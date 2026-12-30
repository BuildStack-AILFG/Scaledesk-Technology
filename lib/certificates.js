import { randomInt } from "node:crypto";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

/**
 * Internship certificates: issued from /admin/certificates, checked by anyone at
 * /verify/<code>.
 *
 * The certificate number is sequential, so it is guessable. Public lookups
 * therefore only ever use the random verification code, never the number.
 */
const COLLECTION = "certificates";
const COUNTERS = "counters";
const SETTINGS = "settings";

// The first number issued by the current count is 0048.
const COUNT_OFFSET = 47;

// No 0/O, 1/I/L or U: these are easily misread when typed from paper.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const CODE_LENGTH = 10;

// The www host is the one that answers without a redirect. This is printed on
// paper inside the QR code, so it must keep working permanently.
const VERIFY_BASE = "https://www.scaledesktechnology.com/verify";

export const ISSUER = {
  name: "ScaleDesk Technology Private Limited",
  cin: "U62013UP2026PTC252848",
  place: "Mau, Uttar Pradesh",
  address: "Mau, Uttar Pradesh 275101, India",
  website: "www.scaledesktechnology.com",
  email: "hr@scaledesktechnology.com",
  signatory: "Shashank Singh",
  signatoryTitle: "Director & COO",
};

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function requireDb() {
  const db = await getDb();
  if (!db) throw httpError(503, "Database is not configured.");
  return db;
}

let indexesReady;
async function getCollection() {
  const collection = (await requireDb()).collection(COLLECTION);
  indexesReady ??= Promise.all([
    collection.createIndex({ code: 1 }, { unique: true }),
    collection.createIndex({ certificateNo: 1 }, { unique: true }),
  ]).catch((error) => {
    indexesReady = undefined;
    throw error;
  });
  await indexesReady;
  return collection;
}

function generateCode() {
  return Array.from({ length: CODE_LENGTH }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
}

/** Accepts "abcde-fghjk", spaces and lower case. Returns null if it cannot be a code. */
export function normalizeCode(input) {
  const code = String(input ?? "").toUpperCase().replace(/[\s-]/g, "");
  return code.length === CODE_LENGTH && [...code].every((c) => ALPHABET.includes(c)) ? code : null;
}

export function formatCode(code) {
  return `${code.slice(0, 5)}-${code.slice(5)}`;
}

export function verifyUrl(code) {
  return `${VERIFY_BASE}/${formatCode(code)}`;
}

/** "2026-12-05" -> "5 December 2026" */
export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isIsoDate(value) {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function parseInput(body) {
  const text = (key, label) => {
    const value = typeof body?.[key] === "string" ? body[key].trim().replace(/\s+/g, " ") : "";
    if (!value) throw httpError(400, `${label} is required.`);
    if (value.length > 80) throw httpError(400, `${label} must be 80 characters or fewer.`);
    return value;
  };
  const date = (key, label) => {
    if (!isIsoDate(body?.[key])) throw httpError(400, `${label} is not a valid date.`);
    return body[key];
  };

  const input = {
    internName: text("internName", "Intern name"),
    designation: text("designation", "Designation"),
    department: text("department", "Department"),
    startDate: date("startDate", "Start date"),
    endDate: date("endDate", "End date"),
    issueDate: date("issueDate", "Issue date"),
  };
  if (input.endDate < input.startDate) throw httpError(400, "End date cannot be before the start date.");
  if (input.issueDate < input.endDate) {
    throw httpError(400, "Issue date cannot be before the internship ends.");
  }
  return input;
}

function serialize(doc) {
  return {
    id: doc._id.toString(),
    code: formatCode(doc.code),
    verifyUrl: verifyUrl(doc.code),
    certificateNo: doc.certificateNo,
    internName: doc.internName,
    designation: doc.designation,
    department: doc.department,
    startDate: doc.startDate,
    endDate: doc.endDate,
    issueDate: doc.issueDate,
    status: doc.status,
  };
}

async function nextCertificateNo(year) {
  const counters = (await requireDb()).collection(COUNTERS);
  const counter = await counters.findOneAndUpdate(
    { _id: "certificate-number" }, // one running count: it does not restart each year
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: "after" }
  );
  return `SDT/CERT/${year}/${String(COUNT_OFFSET + counter.seq).padStart(4, "0")}`;
}

export async function createCertificate(body, adminEmail) {
  const input = parseInput(body);
  const collection = await getCollection();
  const doc = {
    ...input,
    code: generateCode(),
    certificateNo: await nextCertificateNo(input.issueDate.slice(0, 4)),
    status: "valid",
    createdBy: adminEmail,
    createdAt: new Date(),
  };
  const { insertedId } = await collection.insertOne(doc);
  return serialize({ ...doc, _id: insertedId });
}

export async function listCertificates() {
  const collection = await getCollection();
  return (await collection.find().sort({ createdAt: -1 }).toArray()).map(serialize);
}

export async function getCertificateById(id) {
  if (!ObjectId.isValid(id)) return null;
  const doc = await (await getCollection()).findOne({ _id: new ObjectId(id) });
  return doc ? serialize(doc) : null;
}

export async function setCertificateStatus(id, status, adminEmail) {
  if (!["valid", "revoked"].includes(status)) throw httpError(400, "Invalid status.");
  if (!ObjectId.isValid(id)) throw httpError(404, "Certificate not found.");
  const doc = await (await getCollection()).findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { status, statusChangedBy: adminEmail, statusChangedAt: new Date() } },
    { returnDocument: "after" }
  );
  if (!doc) throw httpError(404, "Certificate not found.");
  return serialize(doc);
}

const SIGNATURE_ID = "certificate-signature";
const MAX_SIGNATURE_CHARS = 700_000; // about 500 KB as base64

/** Kept in the database, not in the code, so the signature is never publicly downloadable. */
export async function getSignature() {
  const doc = await (await requireDb()).collection(SETTINGS).findOne({ _id: SIGNATURE_ID });
  return doc?.dataUrl ?? null;
}

export async function saveSignature(dataUrl, adminEmail) {
  if (typeof dataUrl !== "string" || !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(dataUrl)) {
    throw httpError(400, "Choose a PNG or JPG image.");
  }
  if (dataUrl.length > MAX_SIGNATURE_CHARS) throw httpError(400, "The image must be smaller than 500 KB.");
  await (await requireDb())
    .collection(SETTINGS)
    .findOneAndUpdate(
      { _id: SIGNATURE_ID },
      { $set: { dataUrl, updatedBy: adminEmail, updatedAt: new Date() } },
      { upsert: true }
    );
}

/** Public lookup. Throws if the database is unreachable, so callers never report that as "not found". */
export async function findCertificateByCode(input) {
  const code = normalizeCode(input);
  if (!code) return null;
  const doc = await (await getCollection()).findOne({ code });
  return doc ? serialize(doc) : null;
}

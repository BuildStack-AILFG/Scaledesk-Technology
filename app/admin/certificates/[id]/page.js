/* eslint-disable @next/next/no-img-element -- print artwork: must not be resized or lazy-loaded */
import { Great_Vibes } from "next/font/google";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import PrintButton from "../../../components/certificates/PrintButton";
import { ISSUER, formatDate, getCertificateById, getSignature } from "../../../../lib/certificates";
import { getAdminSession } from "../../../../lib/session";
import "./certificate.css";

const cursive = Great_Vibes({ subsets: ["latin"], weight: "400" });

// The browser uses the page title as the PDF file name.
export async function generateMetadata({ params }) {
  if (!(await getAdminSession())) return { title: "Certificate" };
  const certificate = await getCertificateById((await params).id);
  return { title: certificate ? `${certificate.internName} - Internship Certificate` : "Certificate" };
}

export default async function CertificatePrintPage({ params }) {
  if (!(await getAdminSession())) redirect("/admin");
  const c = await getCertificateById((await params).id);
  if (!c) notFound();
  const signature = await getSignature();

  const qr = await QRCode.toString(c.verifyUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#0c2656", light: "#ffffff" },
  });
  const nameSize = c.internName.length > 44 ? "cert-name-xs" : c.internName.length > 28 ? "cert-name-sm" : "";

  return (
    <div className="cert-page min-h-screen bg-zinc-950 text-white">
      <div className="cert-toolbar mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/admin/certificates" className="text-sm text-zinc-400 hover:text-white">
          ← All certificates
        </Link>
        {c.status === "valid" ? (
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-zinc-500">Choose A4, landscape, and turn on background graphics.</p>
            <PrintButton />
          </div>
        ) : (
          <p className="text-sm font-semibold text-red-400">This certificate is revoked and should not be printed.</p>
        )}
      </div>

      <div className="cert-scroll">
        <article className="cert">
          <img className="cert-border" src="/certificates/border.svg" alt="" />
          <img className="cert-logo" src="/certificates/logo.png" alt="ScaleDesk" />
          <p className="cert-company">{ISSUER.name}</p>
          <p className="cert-address">
            {ISSUER.address} &nbsp;|&nbsp; {ISSUER.website}
          </p>
          <h1 className="cert-title">Certificate of Internship</h1>

          <div className="cert-body">
            <p className="cert-intro">This is to certify that</p>
            <p className={`cert-name ${cursive.className} ${nameSize}`}>{c.internName}</p>
            <p>
              has successfully completed an internship as <b>{c.designation}</b> in the <b>{c.department}</b> department
              of {ISSUER.name}, from <b className="cert-date">{formatDate(c.startDate)}</b> to{" "}
              <b className="cert-date">{formatDate(c.endDate)}</b>.
            </p>
            <p>
              During the internship, the intern carried out the assigned work with sincerity and maintained professional
              conduct. We wish them every success in their future endeavours.
            </p>
          </div>

          <div className="cert-footer">
            <div className="cert-sign">
              <p className="cert-value">{formatDate(c.issueDate)}</p>
              <p className="cert-rule">Date of Issue</p>
              <p className="cert-small">Place: {ISSUER.place}</p>
            </div>
            <div className="cert-qr">
              {/* The link also works when the QR code is clicked in the saved PDF. */}
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verify this certificate"
                dangerouslySetInnerHTML={{ __html: qr }}
              />
              <p>Scan to verify</p>
            </div>
            <div className="cert-sign">
              {signature ? <img className="cert-signature" src={signature} alt="Signature" /> : null}
              <p className="cert-rule">{ISSUER.signatory}</p>
              <p className="cert-small">{ISSUER.signatoryTitle}</p>
            </div>
          </div>
          <p className="cert-ids">
            <b>Certificate No.:</b> {c.certificateNo} <b>CIN:</b> {ISSUER.cin}
          </p>
        </article>
      </div>
    </div>
  );
}

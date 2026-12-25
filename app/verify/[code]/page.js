import { BadgeCheck, CircleAlert, CircleX, ShieldX } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import VerifyForm from "../../components/certificates/VerifyForm";
import { ISSUER, findCertificateByCode, formatDate } from "../../../lib/certificates";
import { buildPageMetadata } from "../../../lib/seo/metadata";

// Records contain personal names, so individual results stay out of search engines.
export const metadata = buildPageMetadata({
  title: "Certificate Verification Result",
  path: "/verify",
  metaDescription: "Verification result for a certificate issued by ScaleDesk Technology.",
  noIndex: true,
  noFollow: true,
});

const RESULTS = {
  valid: {
    Icon: BadgeCheck,
    tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
    title: "Valid certificate",
    text: `This certificate was issued by ${ISSUER.name}.`,
  },
  revoked: {
    Icon: ShieldX,
    tone: "border-red-200 bg-red-50 text-red-800",
    title: "Certificate revoked",
    text: `${ISSUER.name} has withdrawn this certificate. It should no longer be accepted.`,
  },
  notFound: {
    Icon: CircleX,
    tone: "border-red-200 bg-red-50 text-red-800",
    title: "Certificate not found",
    text: "We have no certificate with this code. Check the code for typing mistakes and try again.",
  },
  unavailable: {
    Icon: CircleAlert,
    tone: "border-amber-200 bg-amber-50 text-amber-900",
    title: "We could not check this right now",
    text: "This does not mean the certificate is invalid. Please try again in a few minutes.",
  },
};

async function lookUp(code) {
  try {
    const certificate = await findCertificateByCode(code);
    return { certificate, result: certificate ? certificate.status : "notFound" };
  } catch (error) {
    console.error("Certificate lookup failed:", error);
    return { certificate: null, result: "unavailable" };
  }
}

export default async function VerifyResultPage({ params }) {
  await connection(); // always read the current status, never a cached one
  const { code: rawCode } = await params;
  let code = rawCode;
  try {
    code = decodeURIComponent(rawCode);
  } catch {
    /* malformed escape: treated as an unknown code */
  }
  const { certificate, result } = await lookUp(code);
  const { Icon, tone, title, text } = RESULTS[result];

  const rows = certificate && [
    ["Certificate no.", certificate.certificateNo],
    ["Designation", certificate.designation],
    ["Department", certificate.department],
    ["Internship period", `${formatDate(certificate.startDate)} to ${formatDate(certificate.endDate)}`],
    ["Date of issue", formatDate(certificate.issueDate)],
    ["Issued by", ISSUER.name],
    ["Company CIN", ISSUER.cin],
  ];

  return (
    <main className="sd-surface">
      <div className="mx-auto max-w-2xl px-5 py-10 md:py-16">
        <p className="sd-label">Certificate verification</p>
        <div className="sd-card mt-5 overflow-hidden">
          <div role="status" className={`flex items-start gap-4 border-b p-6 md:p-8 ${tone}`}>
            <Icon className="mt-0.5 h-9 w-9 shrink-0" aria-hidden="true" />
            <div>
              <h1 className="text-[22px] font-bold leading-tight md:text-[26px]">{title}</h1>
              <p className="mt-1.5 text-[15px] leading-relaxed">{text}</p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {certificate ? (
              <>
                <p className="text-[14px] text-sd-muted">Awarded to</p>
                <p className="mt-1 break-words text-[26px] font-bold leading-tight text-sd-navy md:text-[30px]">
                  {certificate.internName}
                </p>
                <dl className="mt-6 divide-y divide-sd-line border-t border-sd-line">
                  {rows.map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-4">
                      <dt className="text-[14px] text-sd-muted">{label}</dt>
                      <dd className="break-words text-[15px] font-semibold text-sd-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 rounded-xl bg-sd-tint p-4 text-[14px] leading-relaxed text-sd-body">
                  Compare these details with the certificate you were given. If anything is different, the
                  certificate has been altered. Report it to{" "}
                  <a className="font-semibold text-sd-blue hover:underline" href={`mailto:${ISSUER.email}`}>
                    {ISSUER.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <VerifyForm defaultValue={code.slice(0, 20)} />
                <p className="mt-5 text-[14px] leading-relaxed text-sd-muted">
                  Need help? Write to{" "}
                  <a className="font-semibold text-sd-blue hover:underline" href={`mailto:${ISSUER.email}`}>
                    {ISSUER.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </div>
        {certificate && (
          <Link href="/verify" className="mt-6 inline-block text-[15px] font-semibold text-sd-blue hover:underline">
            Verify another certificate
          </Link>
        )}
      </div>
    </main>
  );
}

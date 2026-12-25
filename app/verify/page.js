import PageHero from "../components/pages/PageHero";
import { ISSUER } from "../../lib/certificates";
import { buildPageMetadata } from "../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Verify a Certificate",
  path: "/verify",
  metaDescription:
    "Check that an internship certificate was issued by ScaleDesk Technology. Scan the QR code printed on the certificate.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Verify a certificate", href: "/verify" },
];

export default function VerifyPage() {
  return (
    <main>
      <PageHero
        crumbs={crumbs}
        label="Certificate verification"
        title="Verify a certificate"
        lead="Confirm that an internship certificate was issued by ScaleDesk Technology. Scan its QR code to see the official record."
        narrow
      />
      <section className="sd-surface py-14 md:py-20">
        <div className="mx-auto max-w-xl px-6">
          <div className="sd-card p-7 md:p-9">
            <ol className="list-decimal space-y-2 pl-5 text-[16px] leading-relaxed text-sd-body">
              <li>Point your phone camera at the QR code on the certificate, or click it in the PDF.</li>
              <li>Check that the page that opens is on {ISSUER.website}.</li>
              <li>Compare the name, role and dates with the certificate.</li>
            </ol>
            <p className="mt-5 text-[14px] leading-relaxed text-sd-muted">
              No QR code on the certificate? Write to{" "}
              <a className="font-semibold text-sd-blue hover:underline" href={`mailto:${ISSUER.email}`}>
                {ISSUER.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

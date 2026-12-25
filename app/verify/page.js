import { redirect } from "next/navigation";
import PageHero from "../components/pages/PageHero";
import VerifyForm from "../components/certificates/VerifyForm";
import { ISSUER } from "../../lib/certificates";
import { buildPageMetadata } from "../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Verify a Certificate",
  path: "/verify",
  metaDescription:
    "Check that an internship certificate was issued by ScaleDesk Technology. Scan the QR code or enter the verification code printed on the certificate.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Verify a certificate", href: "/verify" },
];

export default async function VerifyPage({ searchParams }) {
  const { code } = await searchParams;
  if (typeof code === "string" && code.trim()) {
    redirect(`/verify/${encodeURIComponent(code.trim().slice(0, 40))}`);
  }

  return (
    <main>
      <PageHero
        crumbs={crumbs}
        label="Certificate verification"
        title="Verify a certificate"
        lead="Confirm that an internship certificate was issued by ScaleDesk Technology. Scan its QR code, or enter the verification code printed below it."
        narrow
      />
      <section className="sd-surface py-14 md:py-20">
        <div className="mx-auto max-w-xl px-6">
          <div className="sd-card p-7 md:p-9">
            <VerifyForm />
            <p className="mt-5 text-[14px] leading-relaxed text-sd-muted">
              The code has 10 letters and numbers. No code on the certificate? Write to{" "}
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

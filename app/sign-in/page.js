import JsonLd from "../components/seo/JsonLd";
import PageHero from "../components/pages/PageHero";
import SmartLink from "../components/shell/SmartLink";
import ProductLogo from "../components/shell/ProductLogo";
import Reveal from "../components/shell/Reveal";
import { Arrow, accent } from "../components/ui/CardParts";
import { buildPageMetadata } from "../../lib/seo/metadata";
import { pageGraph } from "../../lib/seo/schema";
import { PLATFORMS } from "../../lib/catalog/platforms";

/** Each product has its own app and login; this page sends people to the right one. */
const LOGINS = {
  "leadforgrow-crm": "https://www.leadforgrow.com/login",
  talkforgrow: "https://www.talkforgrow.in/login",
  dmforgrow: "https://www.dmforgrow.in/login",
  peopleforgrow: "https://hrm.scaledesktechnology.com/login",
};

export const metadata = buildPageMetadata({
  title: "Sign in",
  seoTitle: "Sign in | ScaleDesk Technology",
  metaDescription: "Sign in to LeadForGrow, TalkForGrow, DMForGrow or PeopleForGrow.",
  path: "/sign-in",
  primaryKeyword: "ScaleDesk sign in",
});

export default function SignInPage() {
  const graph = pageGraph({
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Sign in", path: "/sign-in" },
    ],
    page: { title: "Sign in", description: "Choose the product you want to sign in to.", path: "/sign-in" },
  });

  return (
    <>
      <JsonLd data={graph} />
      <main>
        <PageHero
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Sign in", href: "/sign-in" },
          ]}
          label="Sign in"
          title="Which product are you signing in to?"
          lead="Each ScaleDesk product has its own secure app. Pick yours below."
          narrow
        />
        <section className="sd-surface sd-section">
          <ul className="sd-container grid max-w-[880px] gap-4 sm:grid-cols-2">
            {PLATFORMS.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 2) * 60}>
                <SmartLink
                  href={LOGINS[p.slug] ?? p.appUrl}
                  external
                  className="sd-fcard is-hoverable group flex h-full items-center gap-4 p-5"
                  style={accent(p.accent)}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sd-line bg-white">
                    <ProductLogo product={p} size={28} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-[17px] font-semibold tracking-tight text-sd-ink">
                      {p.name} <span className="text-sd-muted">{p.kind}</span>
                    </span>
                    <span className="mt-0.5 block text-[14px] text-sd-muted">{p.tagline}</span>
                  </span>
                  <Arrow />
                </SmartLink>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

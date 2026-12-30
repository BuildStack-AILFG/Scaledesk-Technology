import Link from "next/link";
import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { ButtonPair } from "../fx/Blocks";
import { Appear, LineHeading, Stagger, StaggerItem } from "../fx/Motion";
import CircuitTraces from "../fx/CircuitTraces";
import { tint } from "../fx/Tint";
import PostCard from "../blog/PostCard";
import { getAllPosts } from "../../../lib/blog/posts";

/** Closing call to action over circuit traces. Reused by inner pages. */
export function CtaBand({
  lines = [{ t: "Let's automate" }, { t: "what's next", tone: "grey" }],
  lead = "Book a 30-minute call. We will map how work flows in your business today and show you what to automate first.",
  primary = { label: "Book a demo", href: "/contact?topic=demo" },
  secondary = { label: "Explore services", href: "/services" },
}) {
  return (
    <div className="relative isolate overflow-hidden border border-sd-line-strong px-6 py-20 text-center sm:py-28">
      <div aria-hidden="true" className="sd-grid-bg absolute inset-0 -z-20 [mask-image:radial-gradient(70%_80%_at_50%_50%,#000_20%,transparent_85%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-20 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sd-violet/25 blur-[100px]" />
      <CircuitTraces live preset="cta" className="absolute inset-0 -z-10 h-full w-full" />
      <LineHeading as="h2" flow className="sd-h2 mx-auto max-w-[760px]" lines={lines} />
      <Appear delay={0.4}>
        <p className="mx-auto mt-6 max-w-[520px] text-[15px] leading-relaxed text-sd-body">{tint(lead)}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href={secondary.href} className="sd-btn sd-btn-outline">
            {secondary.label}
          </Link>
          <Link href={primary.href} className="sd-btn sd-btn-primary">
            {primary.label}
          </Link>
        </div>
      </Appear>
    </div>
  );
}

export default function InsightsCta() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Insights" index={7} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Ideas for" }, { t: "growing smarter", tone: "grey" }]} />}
          lead="Practical guides on automation, AI agents, CRM and the engineering behind growing businesses."
        />

        <Stagger className="sd-swipe mt-12 gap-4 md:grid md:grid-cols-3 md:gap-5">
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <PostCard post={p} />
            </StaggerItem>
          ))}
        </Stagger>
        <ButtonPair secondary={{ label: "Read the blog", href: "/blog" }} primary={null} />

        <div className="mt-24 lg:mt-32">
          <CtaBand />
        </div>
      </div>
    </section>
  );
}

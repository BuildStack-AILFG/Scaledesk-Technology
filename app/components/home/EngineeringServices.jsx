import Link from "next/link";
import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { LineHeading, Stagger } from "../fx/Motion";
import { BentoCard, ButtonPair } from "../fx/Blocks";
import Mark from "../shell/Marks";
import { SERVICE_CATEGORIES } from "../../../lib/nav";

/* Glowing mark on a grid disc: the art for each service cell. */
function MarkArt({ mark }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div aria-hidden="true" className="sd-grid-bg absolute inset-0 [mask-image:radial-gradient(50%_60%_at_50%_55%,#000,transparent_80%)]" />
      <div aria-hidden="true" className="absolute bottom-6 h-16 w-56 rounded-[50%] bg-sd-violet/30 blur-[30px]" />
      <div aria-hidden="true" className="absolute bottom-8 h-10 w-52 rounded-[50%] border border-sd-violet/30" />
      <div className="sd-bob relative drop-shadow-[0_0_24px_rgba(139,92,246,0.75)]">
        <Mark name={mark} size={92} color="#a78bfa" />
      </div>
    </div>
  );
}

/** Six service categories in the features-bento layout (3 + 3). */
export default function EngineeringServices() {
  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Engineering services" index={5} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Engineering that" }, { t: "moves business forward", tone: "grey" }]} />}
          lead="AI, software, cloud and design, delivered by one team that owns the outcome from discovery to production."
        />

        <Stagger className="mt-12 grid border-l border-t border-sd-line-strong sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((s) => (
            <BentoCard key={s.slug} className="border-b border-r" art="h-[200px]" title={<Link href={s.href} className="hover:text-sd-violet-hi">{s.name}</Link>} body={s.blurb}>
              <MarkArt mark={s.mark} />
            </BentoCard>
          ))}
        </Stagger>
        <ButtonPair secondary={{ label: "All services", href: "/services" }} />
      </div>
    </section>
  );
}

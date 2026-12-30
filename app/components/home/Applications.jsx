import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { LineHeading } from "../fx/Motion";
import { CubeNetwork, IsoServers, Pyramid } from "../fx/Art";
import { AltRow, ButtonPair } from "../fx/Blocks";

const ROWS = [
  {
    icon: "spark",
    title: "AI agents & automation",
    body: "ForGrow AI agents answer calls, qualify leads and resolve support queries around the clock, then hand over to your team when a human touch matters. Workflows run in the background, so routine work simply disappears.",
    href: "/agents",
    art: <Pyramid labels={["Voice", "Sales", "Support"]} className="h-full w-full" />,
  },
  {
    icon: "orbit",
    title: "Custom software engineering",
    body: "Web platforms, mobile apps and SaaS products engineered around the way you work. Our engineers design, build and maintain the systems your business runs on, from first sprint to production.",
    href: "/services/custom-software-development",
    art: <IsoServers className="h-full w-full" />,
  },
  {
    icon: "arrows",
    title: "Cloud, data & integrations",
    body: "Cloud-native infrastructure, data pipelines and dashboards that connect every tool you use, so information flows on its own and decisions are made on live numbers.",
    href: "/services/cloud-native-development",
    art: <CubeNetwork className="h-full w-full" />,
  },
];

export default function Applications() {
  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Areas of application" index={2} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Built for you" }, { t: "and real-world work", tone: "grey" }]} />}
          lead="See how teams across India use ScaleDesk, from automating customer conversations to engineering the platforms they run on."
        />
        <div className="mt-12 flex flex-col gap-6">
          {ROWS.map((r, i) => (
            <AltRow key={r.title} {...r} flip={i % 2 === 1} />
          ))}
        </div>
        <ButtonPair />
      </div>
    </section>
  );
}

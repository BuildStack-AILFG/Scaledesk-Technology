import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { LineHeading, Stagger } from "../fx/Motion";
import { ChipHub, GlyphStack, StarOrbit } from "../fx/Art";
import { BentoCard as Card, Lanes } from "../fx/Blocks";

/* Every claim below is drawn from WhyScaleDesk / lib/catalog: keep them verifiable. */
const LANES = [
  { chips: ["WhatsApp", "CRM", "AI agent"], speed: "11s" },
  { chips: ["ERP", "Instagram", "Payroll"], speed: "13s", reverse: true },
  { chips: ["Invoices", "Leads", "Support"], speed: "10s" },
];

export default function FeaturesBento() {
  return (
    <section className="sd-section !pt-6">
      <div className="sd-container">
        <SectionLabel label="Features" index={1} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={
            <LineHeading
              className="sd-h2"
              lines={[{ t: "Why you need to" }, { t: "choose ScaleDesk?", tone: "grey" }]}
            />
          }
          lead="ScaleDesk is an automation and engineering company built for Indian businesses. We take the complexity of AI, integrations and infrastructure off your plate, so your team can focus on growth."
        />

        <Stagger className="mt-12 border border-sd-line-strong">
          <div className="grid md:grid-cols-2">
            <Card
              className="border-b md:border-r"
              title="End-to-end automation"
              body="Connect your CRM, WhatsApp, ERP and internal tools through one automation layer, without managing servers or scripts."
            >
              <ChipHub className="h-full w-full max-w-[460px]" />
            </Card>
            <Card
              className="border-b"
              title="Always-on AI agents"
              body="ForGrow AI agents answer, qualify and follow up around the clock, and hand over to your team when it matters."
            >
              <GlyphStack text="24/7" className="text-[clamp(64px,8vw,112px)]" />
            </Card>
          </div>
          <div className="grid md:grid-cols-3">
            <Card
              className="border-b md:border-b-0 md:border-r"
              title="Official, verified APIs"
              body="WhatsApp and Instagram through Meta's official platforms, never unofficial tools that put your number at risk."
              art="h-[210px]"
            >
              <GlyphStack text="API" className="text-[clamp(64px,7vw,96px)]" />
            </Card>
            <Card
              className="border-b md:border-b-0 md:border-r"
              title="Built to scale"
              body="From a five-person team to multi-branch operations, systems that grow without a rebuild."
              art="h-[210px]"
            >
              <StarOrbit className="h-full w-full max-w-[340px]" />
            </Card>
            <Card
              title="Fast to go live"
              body="Our team connects your channels, imports your data and ships the first automations with you."
              art="h-[210px]"
            >
              <Lanes lanes={LANES} />
            </Card>
          </div>
        </Stagger>
      </div>
    </section>
  );
}

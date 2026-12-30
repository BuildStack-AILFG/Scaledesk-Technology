import { BadgeCheck, Cloud, Handshake, LockKeyhole, UserRoundCheck } from "lucide-react";
import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { LineHeading } from "../fx/Motion";
import TreeTimeline from "../fx/TreeTimeline";

/*
 * Trust points. Each must stay true; sources: app/components/home/WhyScaleDesk
 * history, lib/legal (privacy, security) and lib/catalog/agents.
 * CONFIRM(owner): "Scalable cloud architecture" wording with engineering.
 */
const NODES = [
  {
    icon: <BadgeCheck size={30} strokeWidth={1.4} />,
    title: "Official, verified APIs",
    body: "WhatsApp and Instagram run on Meta's official platforms, keeping your number and account safe.",
  },
  {
    icon: <LockKeyhole size={30} strokeWidth={1.4} />,
    title: "Your data stays yours",
    body: "We never sell your data or train AI on your customers' conversations.",
  },
  {
    icon: <Cloud size={30} strokeWidth={1.4} />,
    title: "Scalable cloud architecture",
    body: "Modern cloud infrastructure that grows with your usage: no bottlenecks, no surprises.",
  },
  {
    icon: <UserRoundCheck size={30} strokeWidth={1.4} />,
    title: "Human handover built in",
    body: "AI agents hand over to a person whenever it matters, so no customer ever gets stuck.",
  },
  {
    icon: <Handshake size={30} strokeWidth={1.4} />,
    title: "Set up for you",
    body: "Our team connects your channels, imports your contacts and builds the first automations with you.",
  },
];

export default function Reliability() {
  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Security & reliability" index={3} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Systems" }, { t: "engineered for stability and trust", tone: "grey" }]} />}
          lead="ScaleDesk builds enterprise-grade systems that stay secure, available and fast. You focus on running the business; we handle reliability and protection at every layer."
        />
        <div className="mt-16 lg:mt-24">
          <TreeTimeline nodes={NODES} />
        </div>
      </div>
    </section>
  );
}

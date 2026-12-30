import Image from "next/image";
import Link from "next/link";
import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { ButtonPair } from "../fx/Blocks";
import { LineHeading, Stagger, StaggerItem } from "../fx/Motion";
import { fill, IMG } from "../../../lib/images";

/** Every industry as a violet-duotone photo tile with a hairline frame. */
export default function IndustriesGrid({ items }) {
  const tiles = items.filter((i) => IMG[`ind-${i.slug}`]);

  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Industries" index={6} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Built for how" }, { t: "your industry works", tone: "grey" }]} />}
          lead="From clinics and factories to fintech and logistics, we automate the workflows that matter in your sector and engineer around its rules."
        />

        <Stagger gap={0.06} className="mt-12 grid grid-cols-2 gap-px border border-sd-line-strong bg-sd-line-strong md:grid-cols-3 lg:grid-cols-5">
          {tiles.map((t, i) => (
            <StaggerItem key={t.href} className="bg-sd-bg">
              <Link href={t.href} className="group relative block aspect-[4/5] overflow-hidden">
                <div className="sd-photo absolute inset-0">
                  <Image
                    {...fill(`ind-${t.slug}`)}
                    sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    className="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 z-[2] bg-[linear-gradient(180deg,rgba(10,7,20,0.1)_30%,rgba(10,7,20,0.92)_100%)]" />
                <div className="sd-grid-bg absolute inset-0 z-[2] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 z-[3] text-[11px] tabular-nums text-white/50">[{String(i + 1).padStart(2, "0")}]</span>
                <span className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-2 p-4 sm:p-5">
                  <span className="text-[13px] uppercase tracking-[0.04em] text-white sm:text-[14px]">{t.label}</span>
                  <span aria-hidden="true" className="text-sd-violet-hi opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                    &rarr;
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <ButtonPair secondary={{ label: "All industries", href: "/industries" }} />
      </div>
    </section>
  );
}

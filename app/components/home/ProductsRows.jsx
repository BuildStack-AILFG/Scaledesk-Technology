import Image from "next/image";
import SectionLabel, { SectionHead } from "../fx/SectionLabel";
import { LineHeading } from "../fx/Motion";
import { ProductChip } from "../fx/Art";
import { AltRow, ButtonPair } from "../fx/Blocks";
import { channelOf, chipTone, tint } from "../fx/Tint";

const ICONS = ["spark", "nodes", "orbit", "arrows"];

/** The ForGrow suite in the reference's alternating art | text rows. */
export default function ProductsRows({ products }) {
  return (
    <section className="sd-section !pt-8">
      <div className="sd-container">
        <SectionLabel label="Products" index={4} />
        <SectionHead
          className="mt-16 lg:mt-24"
          heading={<LineHeading flow className="sd-h2 max-w-[620px]" lines={[{ t: "Four products." }, { t: "Every part of growth.", tone: "grey" }]} />}
          lead="The ForGrow suite: CRM, WhatsApp, Instagram and HR software, built by our engineers and set up for you. Start with one; each gets better with the others."
        />
        <div className="mt-12 flex flex-col gap-6">
          {products.map((p, i) => (
            <AltRow
              key={p.slug}
              flip={i % 2 === 1}
              channel={channelOf(p.name)}
              icon={ICONS[i % ICONS.length]}
              href={p.href}
              title={`${p.name} · ${p.kind}`}
              body={p.heroLead}
              art={
                <ProductChip channel={channelOf(p.name)}>
                  {p.logo?.white ? (
                    <Image src={p.logo.white} alt={`${p.name} logo`} width={160} height={48} className="h-auto max-h-12 w-full object-contain" />
                  ) : (
                    <span className="text-[18px] font-medium tracking-[-0.02em] text-white">{p.name}</span>
                  )}
                </ProductChip>
              }
            >
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.points.slice(0, 4).map((pt) => (
                  <li key={pt} className={`sd-chip ${chipTone(pt)}`}>
                    <span>{tint(pt)}</span>
                  </li>
                ))}
              </ul>
            </AltRow>
          ))}
        </div>
        <ButtonPair secondary={{ label: "All products", href: "/products" }} />
      </div>
    </section>
  );
}

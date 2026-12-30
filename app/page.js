import { preload } from "react-dom";
import Link from "next/link";
import { DM_Mono, Host_Grotesk } from "next/font/google";
import JsonLd from "./components/seo/JsonLd";
import Image from "next/image";
import Reveal from "./components/shell/Reveal";
import Film from "./components/landing/Film";
import IndustryWheel from "./components/landing/IndustryWheel";
import Mark from "./components/shell/Marks";
import { buildPageMetadata } from "../lib/seo/metadata";
import { pageGraph } from "../lib/seo/schema";
import { INDUSTRIES_NAV, PLATFORMS_NAV } from "../lib/nav";
import { getIndustry } from "../lib/seo/industries";
import { getAllPosts } from "../lib/blog/posts";
import { IMG } from "../lib/images";
import "./components/landing/landing.css";

const display = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-landing", display: "swap" });

const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-landing-mono", display: "swap" });

const DESCRIPTION =
  "ScaleDesk Technology is India's automation and engineering partner: AI agents, workflow automation, custom software and cloud, plus the ForGrow suite (LeadForGrow CRM, TalkForGrow, DMForGrow, PeopleForGrow). Engineered in India, set up for you.";

const graph = pageGraph({
  page: { title: "ScaleDesk Technology — Engineering intelligent automation", description: DESCRIPTION, path: "/" },
});

export const metadata = buildPageMetadata({
  title: "Engineering intelligent automation — AI agents, software & cloud for Indian businesses",
  seoTitle: "ScaleDesk | Automation & Engineering Company in India",
  metaDescription: DESCRIPTION,
  path: "/",
  primaryKeyword: "automation and engineering company in India",
  secondaryKeywords: ["ScaleDesk Technology", "ScaleDesk", "LeadForGrow", "TalkForGrow", "DMForGrow", "PeopleForGrow", "ForGrow AI", "AI agents for business"],
});

export const viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

/* Every claim on this page comes from lib/catalog, lib/legal or lib/proof: keep them verifiable. */
const BELIEF = "Good businesses lose hours every day to work nobody should have to do by hand. We build the technology that takes on that work, so people can give their time to customers, craft and growth.";

const GOALS = [
  { film: "forest", title: "Give people their time back", body: "AI takes on the calls, follow-ups and paperwork. Your team steps in when judgement matters.", cta: "How our AI works", href: "/agents" },
  { film: "world", title: "Put world-class technology within reach", body: "The tools the largest companies rely on, designed and set up for yours by one dedicated team.", cta: "About ScaleDesk", href: "/about" },
  { film: "datacentre", title: "Build systems that last", body: "Software, data and cloud engineered around how you work, ready for the size you plan to be.", cta: "What we engineer", href: "/services" },
];

/* `line` runs edge to edge at y=150 in a 300x200 box, so the four drawings join into one line. */
const COMMITMENTS = [
  { title: "Official APIs only", line: "M0 150H98A60 60 0 1 1 202 150A60 60 0 0 1 98 150M202 150H300", accent: "M124 121l18 18 34-38", body: "WhatsApp and Instagram run on Meta's official platforms, which keeps your number and account safe." },
  { title: "Your data stays yours", line: "M0 150H104V122Q104 110 116 110H184Q196 110 196 122V168Q196 180 184 180H116Q104 180 104 168V150M122 110V88a28 28 0 0 1 56 0V110M196 150H300", accent: "M150 136v18", body: "We never sell your data or train AI on your customers' conversations." },
  { title: "People stay in charge", line: "M0 150H92C96 128 120 118 150 118S204 128 208 150H300M174 80a24 24 0 1 1-48 0a24 24 0 1 1 48 0", accent: "M212 66h38M212 82h22", body: "AI agents hand over to your team whenever it matters, so no customer gets stuck." },
  { title: "We set it up with you", line: "M0 150H84V122H108V150H120V98H144V150H156V74H180V150H192V46H216V150H300", accent: "M82 92L150 40M128 38h24v24", body: "Our team connects your channels, imports your contacts and builds the first automations." },
];

const upper = (t) => t[0].toUpperCase() + t.slice(1).replace(/\.?$/, ".");
const INDUSTRIES = INDUSTRIES_NAV.filter((i) => IMG[`ind-${i.slug}`]).map((i) => ({ name: i.label, href: i.href, line: upper(getIndustry(i.slug).h1.split(": ").pop()), image: IMG[`ind-${i.slug}`].src }));

const PRODUCT_ART = { "leadforgrow-crm": "crm", talkforgrow: "messaging", dmforgrow: "social", peopleforgrow: "hr" };
const postPhoto = (slug) => IMG[slug.includes("instagram") ? "prod-instagram" : slug.includes("whatsapp") ? "prod-whatsapp" : "engineering"].src;
const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Home() {
  preload("/video/data-horizon.jpg", { as: "image", fetchPriority: "high" });
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <JsonLd data={graph} />
      <main className={`sd-home sdl ${display.variable} ${mono.variable}`}>
        <section className="sdl-hero">
          <div className="sd-container sdl-hero-text">
            <h1>{"Lifting every business with AI".split(" ").map((w, i) => <span key={w} style={{ "--w": i }}>{w} </span>)}</h1>
            <p>From the first idea to everyday use, we build the AI and software that ambitious companies run on.</p>
            <div className="sdl-actions">
              <Link href="/contact?topic=demo" className="sd-btn sd-btn-primary">Talk to us</Link>
              <Link href="/about" className="sd-btn sd-btn-outline">Who we are</Link>
            </div>
          </div>
          <Film name="data-horizon" />
        </section>

        <section className="sdl-belief">
          <div className="sd-container">
            <p className="sdl-belief-text">
              {BELIEF.split(" ").map((w, i, all) => <span key={i} style={{ "--w": i / all.length }}>{w} </span>)}
            </p>
          </div>
        </section>

        <section className="sdl-goals">
          <Reveal className="sd-container sdl-center"><h2>What we are here to do</h2></Reveal>
          {GOALS.map((g) => (
            <article key={g.film} className="sdl-goal">
              <Film name={g.film} />
              <div className="sdl-goal-text">
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <Link href={g.href} className="sd-btn sdl-btn-light">{g.cta}</Link>
              </div>
            </article>
          ))}
        </section>

        <section className="sdl-products">
          <div className="sd-container">
            <Reveal><h2>Our own products, already at work</h2></Reveal>
            <ul>
              {PLATFORMS_NAV.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 60}>
                  <Link href={p.href}>
                    <span className="sdl-card-art">
                      <Image src={`/images/landing/silk-${PRODUCT_ART[p.slug]}.jpg`} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" />
                      <b>
                        {p.logo ? <Image src={p.logo.white} alt="" width={30} height={30} /> : <Mark name={p.mark} size={30} color="#ffffff" />}
                        {p.name}
                      </b>
                    </span>
                    <small>{p.kind}</small>
                    <h3>{p.heroTitle}</h3>
                    <em>Learn more</em>
                    <svg className="sdl-card-notch" width="120" height="76" viewBox="0 0 120 76" aria-hidden="true">
                      <path d="M0 76Q12 76 17 65L38 21Q42 12 52 12H106Q120 12 120 0V76Z" />
                      <path d="M66 44h26M82 34l10 10-10 10" />
                    </svg>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <IndustryWheel items={INDUSTRIES} title="Fluent in your industry" />

        <section className="sdl-section sdl-dark">
          <div className="sd-container">
            <Reveal className="sdl-trust-head">
              <h2>Progress you can trust</h2>
              <p>Four promises that run through every project we take on.</p>
            </Reveal>
            <ol className="sdl-trust">
              {COMMITMENTS.map((c, i) => (
                <li key={c.title} style={{ "--i": i }}>
                  <svg viewBox="0 0 300 200" aria-hidden="true">
                    <path d={c.line} pathLength="1" />
                    <path d={c.accent} pathLength="1" />
                  </svg>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sdl-section">
          <div className="sd-container">
            <Reveal className="sdl-posts-head">
              <h2>From our engineers</h2>
              <Link href="/blog" className="sdl-textlink">Read the blog</Link>
            </Reveal>
            <ul className="sdl-posts">
              {posts.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 70}>
                  <Link href={`/blog/${p.slug}`}>
                    <span><Image src={postPhoto(p.slug)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" /></span>
                    <h3>{p.title}</h3>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="sdl-cta">
          <Film name="circuit" />
          <div className="sd-container">
            <Reveal>
              <h2>Where should AI start in your business?</h2>
              <p>Give us 30 minutes. We will look at how work flows today and tell you what to automate first.</p>
              <Link href="/contact?topic=demo" className="sd-btn sdl-btn-light">Book a call</Link>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}

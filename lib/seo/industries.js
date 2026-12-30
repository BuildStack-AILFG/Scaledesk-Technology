import { createSeoPage, DEFAULT_INTERNAL_LINKS } from "./page-builder";

/**
 * Industry solution pages: the problem growing businesses in each industry have, which ForGrow
 * products help, and a concrete workflow. Rendered by app/components/pages/ContentPage.jsx
 * (sections = "How we help" cards, h2s = "What we cover" list, faqs = FAQ).
 *
 * RULE: no compliance certifications, customers or results we cannot show.
 */
function industryPage(def) {
  return createSeoPage({
    category: "industry",
    searchIntent: "commercial",
    internalLinks: DEFAULT_INTERNAL_LINKS,
    cta: { label: "Talk to us about your business", href: "/contact" },
    ...def,
  });
}

const f = (question, answer) => ({ question, answer });

export const INDUSTRIES = [
  industryPage({
    slug: "healthcare",
    title: "Healthcare & Clinics",
    seoTitle: "WhatsApp, CRM & AI for Clinics and Healthcare | ScaleDesk",
    metaDescription:
      "Help clinics and healthcare providers answer every enquiry, book more appointments and cut no-shows with WhatsApp automation, a patient-enquiry CRM and AI voice agents.",
    primaryKeyword: "WhatsApp automation for clinics",
    secondaryKeywords: ["clinic CRM India", "appointment reminders WhatsApp", "patient enquiry management"],
    h1: "Healthcare: answer every patient, fill every slot",
    intro:
      "Patients message on WhatsApp, call after hours and ask the same questions about timings, fees and doctors. ScaleDesk helps clinics and healthcare providers reply instantly, book appointments without phone tag and remind patients so fewer slots go empty.",
    sections: [
      {
        title: "The problem: enquiries arrive when the front desk is busy",
        content:
          "Most clinics lose patients between the first message and the booking. Calls go unanswered during consultations, WhatsApp messages wait until evening, and nobody follows up with the person who asked about a procedure last week. Each of those is a booking that went to the clinic next door.",
      },
      {
        title: "Reply and book on WhatsApp with TalkForGrow",
        content:
          "TalkForGrow gives your front desk one shared WhatsApp inbox. A chat flow answers timings, fees and doctor availability, collects the patient's preferred slot and hands over to a person for anything clinical. Approved templates send booking confirmations and next-day reminders.",
      },
      {
        title: "Never miss a call with the Voice Agent",
        content:
          "The ForGrow Voice Agent answers calls when your team cannot, books or reschedules appointments within the rules you set, and passes anything sensitive to your staff with a summary. Callers are told they are speaking to an automated assistant.",
      },
      {
        title: "Follow up every enquiry in LeadForGrow",
        content:
          "Enquiries about higher-value treatments go into LeadForGrow with their source and an owner, so someone calls back, sends information and books a consultation instead of the lead going cold.",
      },
    ],
    h2s: ["WhatsApp booking and reminders", "After-hours call answering", "Treatment enquiry follow-up", "Patient feedback after visits", "Shared front-desk inbox"],
    faqs: [
      f("Can patients book on WhatsApp?", "Yes. A TalkForGrow chat flow collects the patient's details and preferred time, and your team confirms the slot, or it books directly if you connect your calendar as part of setup."),
      f("Will the AI give medical advice?", "No. You set it to answer only practical questions such as timings, fees and directions, and it hands anything clinical to your staff."),
      f("How are patient details kept private?", "Only your team can see your inbox and records, data is encrypted in transit, and we never use your patients' conversations to train AI models. You remain responsible for the notices you give patients."),
    ],
    relatedSlugs: ["education", "ecommerce", "startup"],
  }),
  industryPage({
    slug: "education",
    title: "Education & Coaching",
    seoTitle: "Admissions CRM & WhatsApp Automation for Coaching Institutes | ScaleDesk",
    metaDescription:
      "Help schools, coaching institutes and edtechs capture admission enquiries from ads, Instagram and WhatsApp, book demo classes and follow up every parent and student.",
    primaryKeyword: "CRM for coaching institutes",
    secondaryKeywords: ["admission enquiry management", "WhatsApp for coaching classes", "education lead management"],
    h1: "Education: turn admission enquiries into enrolments",
    intro:
      "Admission season brings hundreds of enquiries from ads, Instagram, WhatsApp and walk-ins. ScaleDesk helps institutes reply in minutes, book demo classes and follow up every parent until they decide, without a spreadsheet.",
    sections: [
      {
        title: "The problem: enquiries scattered across five places",
        content:
          "Leads arrive from Meta ads, the website, Instagram comments, WhatsApp and phone calls. Counsellors work from different lists, the same parent gets called twice while another never hears back, and nobody knows which campaign actually brought enrolments.",
      },
      {
        title: "One pipeline in LeadForGrow",
        content:
          "Every enquiry lands in LeadForGrow with its source and an owner. Counsellors see the stage of each family (enquiry, demo booked, counselled, enrolled), get reminders for call-backs and see which ads and posts produce admissions, not just clicks.",
      },
      {
        title: "Instant replies on WhatsApp and Instagram",
        content:
          "TalkForGrow sends the fee structure and batch timings the moment someone asks on WhatsApp, and DMForGrow replies in DMs to everyone who comments “details” on your reels. Both offer a demo-class slot right in the chat.",
      },
      {
        title: "Keep students informed after they join",
        content:
          "Use approved WhatsApp templates for timetables, test reminders and fee due dates, sent to the right batch at the right time.",
      },
    ],
    h2s: ["Admission enquiry pipeline", "Demo-class booking", "Reel comment to DM", "Fee and timetable reminders", "Campaign-to-admission reports"],
    faqs: [
      f("Can we see which ad brings admissions?", "Yes. Each lead keeps its source in LeadForGrow, so you can compare ads, posts and channels by enrolments."),
      f("Can counsellors share one WhatsApp number?", "Yes. TalkForGrow's shared inbox lets the whole team answer from one number, with chats assigned to each counsellor."),
      f("Do you work with small institutes?", "Yes. Many coaching institutes start with just WhatsApp or Instagram, then add more as they grow."),
    ],
    relatedSlugs: ["healthcare", "startup", "saas"],
  }),
  industryPage({
    slug: "ecommerce",
    title: "E-commerce & D2C",
    seoTitle: "WhatsApp & Instagram Automation for E-commerce and D2C | ScaleDesk",
    metaDescription:
      "Help D2C brands and online stores answer “price?” comments, recover carts on WhatsApp, run campaigns customers read and support orders from one inbox.",
    primaryKeyword: "WhatsApp automation for D2C brands",
    secondaryKeywords: ["Instagram comment to DM", "abandoned cart WhatsApp", "ecommerce customer support inbox"],
    h1: "E-commerce: sell in the chat, support in one inbox",
    intro:
      "Your customers discover you on Instagram, ask questions on WhatsApp and expect answers in minutes. ScaleDesk helps online stores turn comments into orders, bring back abandoned carts and handle order questions without hiring a bigger support team.",
    sections: [
      {
        title: "The problem: interest that never becomes an order",
        content:
          "“Price?” comments go unanswered, carts are abandoned, and order-status questions pile up in DMs. Every slow reply is a sale that went to another tab.",
      },
      {
        title: "Turn comments into DMs with DMForGrow",
        content:
          "When someone comments on a product reel, DMForGrow replies in their DMs within seconds with the price, sizes and a buy link, and captures their contact so you can follow up later.",
      },
      {
        title: "Campaigns and order updates with TalkForGrow",
        content:
          "Send approved WhatsApp templates for new launches and offers to customers who opted in, and answer order questions from one shared inbox. Chat flows handle common questions such as delivery time, returns and sizes.",
      },
      {
        title: "Know your best customers",
        content:
          "LeadForGrow keeps every customer's conversations and purchases together, so your team can recognise repeat buyers and follow up high-value enquiries personally.",
      },
    ],
    h2s: ["Comment-to-DM for product reels", "WhatsApp launch and offer campaigns", "Order-status and returns flows", "Shared support inbox", "Customer history in one place"],
    faqs: [
      f("Can it send cart-abandonment messages?", "Yes, using an approved WhatsApp template triggered from your store through webhooks or an integration we set up with you."),
      f("Does it work with Shopify or WooCommerce?", "We connect TalkForGrow and LeadForGrow to stores through their APIs or webhooks as part of setup. Talk to us about your store."),
      f("Is Instagram automation allowed?", "Yes, when it uses Instagram's official API and replies to people who engaged with you. DMForGrow works that way."),
    ],
    relatedSlugs: ["startup", "saas", "logistics"],
  }),
  industryPage({
    slug: "saas",
    title: "SaaS & Tech Companies",
    seoTitle: "Lead Management & Engineering for SaaS Companies | ScaleDesk",
    metaDescription:
      "Help SaaS companies route and follow up trial and demo leads, run onboarding conversations on WhatsApp, and get engineering help to build product faster.",
    primaryKeyword: "lead management for SaaS",
    secondaryKeywords: ["SaaS demo lead follow up", "SaaS product engineering India", "trial user onboarding WhatsApp"],
    h1: "SaaS: follow up every trial, ship product faster",
    intro:
      "SaaS teams in India sell to customers who want quick answers on WhatsApp, not just email. ScaleDesk helps you route demo and trial leads to the right person, onboard users in the chat, and add engineers when your roadmap outgrows your team.",
    sections: [
      {
        title: "The problem: trials that go quiet",
        content:
          "Sign-ups arrive from ads, content and partners, then wait in a shared inbox. By the time sales calls, the trial has ended and the user has moved on.",
      },
      {
        title: "Route and score leads in LeadForGrow",
        content:
          "LeadForGrow captures sign-ups and demo requests with their source, assigns them automatically and scores them with AI, so your team calls the most promising accounts first and every trial gets a follow-up sequence.",
      },
      {
        title: "Onboard on WhatsApp with TalkForGrow",
        content:
          "Many Indian buyers reply on WhatsApp far faster than email. Use templates and chat flows to welcome new users, share setup tips and book onboarding calls.",
      },
      {
        title: "Engineers when you need them",
        content:
          "Our engineering team can build features, integrations or a new product alongside yours, in short cycles with code you own.",
      },
    ],
    h2s: ["Trial and demo lead routing", "AI lead scoring", "WhatsApp onboarding", "Product and integration engineering", "Pipeline reporting"],
    faqs: [
      f("Can LeadForGrow receive sign-ups from our app?", "Yes, through website forms, webhooks or an integration we build with you."),
      f("Do you build SaaS products?", "Yes. Our services team builds web apps, multi-tenant SaaS products and integrations. See our SaaS Development service."),
      f("Who owns the code you write?", "You own the custom code once it is paid for; our own products and reusable tools stay ours."),
    ],
    relatedSlugs: ["startup", "enterprise", "ecommerce"],
  }),
  industryPage({
    slug: "startup",
    title: "Startups",
    seoTitle: "CRM, WhatsApp & Engineering for Startups | ScaleDesk",
    metaDescription:
      "Give your startup a sales system from day one: one CRM for every lead, WhatsApp and Instagram automation, AI agents, and engineers to build your MVP.",
    primaryKeyword: "CRM for startups India",
    secondaryKeywords: ["startup sales tools", "MVP development India", "WhatsApp for startups"],
    h1: "Startups: a sales system from day one",
    intro:
      "Early teams lose deals because leads live in DMs, WhatsApp and someone's notebook. ScaleDesk gives startups one place for every lead, automation that replies while you build, and engineers when you need to ship faster.",
    sections: [
      {
        title: "The problem: founders doing everything",
        content:
          "The founder answers Instagram at midnight, the sales hire tracks leads in a spreadsheet and nobody can say how many enquiries came last month. Growth stalls because follow-up depends on memory.",
      },
      {
        title: "Start with the channel you sell on",
        content:
          "Pick TalkForGrow if customers talk to you on WhatsApp, DMForGrow if they find you on Instagram, or LeadForGrow if leads come from many places. Each one grows with you.",
      },
      {
        title: "Let AI handle the first reply",
        content:
          "AI replies answer common questions from your own information and hand over to you when a real conversation starts, so no lead waits until morning.",
      },
      {
        title: "Build your MVP with us",
        content:
          "Our engineers can build your first product or a key integration in short cycles, so you get something in users' hands quickly and own the code.",
      },
    ],
    h2s: ["One CRM for every lead", "WhatsApp and Instagram automation", "AI first replies", "MVP and product engineering", "Founder-friendly pricing"],
    faqs: [
      f("Which product should we start with?", "Start where your customers talk to you: WhatsApp (TalkForGrow), Instagram (DMForGrow), or many channels (LeadForGrow). You can add the others later."),
      f("Is there a free trial?", "Yes. TalkForGrow and DMForGrow have 14-day free trials with no card, and LeadForGrow can be tried without a card too."),
      f("Can you build our MVP?", "Yes. Talk to us about scope; you will get a written proposal with a timeline and price before anything starts."),
    ],
    relatedSlugs: ["saas", "ecommerce", "education"],
  }),
  industryPage({
    slug: "enterprise",
    title: "Enterprise & Multi-Location Businesses",
    seoTitle: "Lead Management & Automation for Multi-Location Businesses | ScaleDesk",
    metaDescription:
      "Help multi-branch and enterprise teams route leads to the right branch, run WhatsApp at scale with team permissions, and integrate ForGrow products with existing systems.",
    primaryKeyword: "lead management for multi-location business",
    secondaryKeywords: ["enterprise WhatsApp inbox", "branch lead routing", "CRM integration services"],
    h1: "Enterprise: one view of every lead, across every branch",
    intro:
      "Larger businesses run many teams, numbers and locations. ScaleDesk helps you route each lead to the right branch or team, give managers visibility, and connect our products to the systems you already run.",
    sections: [
      {
        title: "The problem: no single view",
        content:
          "Each branch has its own phone, WhatsApp and spreadsheet. Head office cannot see response times or conversion, and good leads fall between teams.",
      },
      {
        title: "Route leads to the right team",
        content:
          "LeadForGrow assigns leads by source, location or product to the right branch or person, with reminders and reporting for managers.",
      },
      {
        title: "WhatsApp at scale, with control",
        content:
          "TalkForGrow supports multiple numbers and team members with roles, so branches can answer customers while managers see every conversation.",
      },
      {
        title: "Integrations and custom work",
        content:
          "Our engineers connect ForGrow products to your ERP, website or internal tools, and build what is missing, with security reviews and data processing terms for your procurement team.",
      },
    ],
    h2s: ["Branch and team lead routing", "Multi-number WhatsApp", "Manager dashboards", "Integration with existing systems", "Data processing terms for procurement"],
    faqs: [
      f("Do you sign a Data Processing Agreement?", "Yes. Our Data Processing Terms apply to every customer, and we can countersign a DPA for your procurement process."),
      f("Can you answer a security questionnaire?", "Yes, honestly. We describe what we do today on our Security page and will answer your questionnaire in detail."),
      f("Is there enterprise pricing?", "Yes. Enterprise plans have custom limits and invoicing. Talk to us for a quote."),
    ],
    relatedSlugs: ["manufacturing", "logistics", "fintech"],
  }),
  industryPage({
    slug: "fintech",
    title: "Financial Services & Fintech",
    seoTitle: "Lead Follow-Up & WhatsApp for Financial Services | ScaleDesk",
    metaDescription:
      "Help loan, insurance and investment businesses follow up every lead quickly, collect documents and send reminders on WhatsApp, with AI agents for routine calls.",
    primaryKeyword: "CRM for loan and insurance agents",
    secondaryKeywords: ["WhatsApp for financial services", "EMI reminder WhatsApp", "fintech lead management"],
    h1: "Financial services: faster follow-up, fewer dropped applications",
    intro:
      "Loan, insurance and investment leads are expensive and go cold fast. ScaleDesk helps financial services teams contact every lead within minutes, collect documents without endless calls, and send payment reminders customers actually see.",
    sections: [
      {
        title: "The problem: slow response loses applicants",
        content:
          "Leads from aggregators and ads arrive all day. The first business to call usually wins, yet many teams take hours, and applications stall waiting for documents.",
      },
      {
        title: "Instant first contact",
        content:
          "LeadForGrow assigns each lead the moment it arrives and starts a follow-up sequence. The ForGrow Sales Agent can make the first call or WhatsApp message to qualify interest.",
      },
      {
        title: "Documents and updates on WhatsApp",
        content:
          "TalkForGrow lets customers send documents and get application updates on WhatsApp, with templates for each stage and a person available when needed.",
      },
      {
        title: "Reminders that get paid",
        content:
          "Approved WhatsApp templates remind customers about EMIs, renewals and premiums with a payment link, and the Financial Agent can follow up on overdue invoices for your own billing.",
      },
    ],
    h2s: ["Instant lead assignment", "Qualification calls and messages", "Document collection on WhatsApp", "EMI and renewal reminders", "Collections follow-up"],
    faqs: [
      f("Can customers send documents on WhatsApp?", "Yes. Documents and images sent on WhatsApp arrive in the TalkForGrow inbox with the conversation."),
      f("Do you follow RBI or IRDAI rules for us?", "You remain responsible for your regulatory obligations. We configure messages and agents to your scripts, and you approve them."),
      f("Can calls be recorded?", "The Voice Agent can record and transcribe calls; you must inform callers and follow TRAI rules on promotional calls."),
    ],
    relatedSlugs: ["enterprise", "saas", "startup"],
  }),
  industryPage({
    slug: "manufacturing",
    title: "Manufacturing & Distribution",
    seoTitle: "Dealer Enquiries, WhatsApp & HR for Manufacturers | ScaleDesk",
    metaDescription:
      "Help manufacturers and distributors handle dealer and bulk enquiries on WhatsApp, follow up quotes in a CRM, and run attendance and payroll for plant teams.",
    primaryKeyword: "CRM for manufacturers India",
    secondaryKeywords: ["dealer enquiry management", "WhatsApp for distributors", "attendance and payroll for factories"],
    h1: "Manufacturing: track every quote, pay every worker on time",
    intro:
      "Manufacturers win business through dealer and bulk enquiries that need quotes and follow-up, and run large teams on shifts. ScaleDesk helps on both sides: a CRM for quotes and dealers, and PeopleForGrow for attendance and payroll.",
    sections: [
      {
        title: "The problem: quotes that never get followed up",
        content:
          "Enquiries come from IndiaMART, trade shows, WhatsApp and calls. Quotes are sent, then forgotten, and nobody knows which dealers are going quiet.",
      },
      {
        title: "Quotes and dealers in LeadForGrow",
        content:
          "Track every enquiry and quote as a deal with a value and next step, with reminders to follow up and a view of each dealer's history.",
      },
      {
        title: "WhatsApp for dealers and distributors",
        content:
          "TalkForGrow lets your sales team share catalogues, price lists and order updates with dealers from one shared number.",
      },
      {
        title: "Attendance and payroll with PeopleForGrow",
        content:
          "Record attendance and leave for plant and office staff, run payroll from it and share payslips, without separate spreadsheets for each site.",
      },
    ],
    h2s: ["Enquiry and quote tracking", "Dealer communication on WhatsApp", "Follow-up reminders", "Shift attendance and leave", "Payroll and payslips"],
    faqs: [
      f("Can we import leads from marketplaces like IndiaMART?", "We can connect lead sources that offer an API or email alerts as part of setup. Talk to us about yours."),
      f("Does PeopleForGrow handle shifts?", "PeopleForGrow tracks attendance and leave for your teams; talk to us about your shift patterns so we can set it up correctly."),
      f("Can sales and HR use one vendor?", "Yes. LeadForGrow, TalkForGrow and PeopleForGrow are all ScaleDesk products, with one team to support you."),
    ],
    relatedSlugs: ["logistics", "enterprise", "energy"],
  }),
  industryPage({
    slug: "logistics",
    title: "Logistics & Transport",
    seoTitle: "WhatsApp Updates, Lead Follow-Up & HR for Logistics | ScaleDesk",
    metaDescription:
      "Help logistics and transport companies answer rate enquiries fast, send shipment updates on WhatsApp, and manage attendance and payroll for field teams.",
    primaryKeyword: "WhatsApp for logistics companies",
    secondaryKeywords: ["shipment updates WhatsApp", "logistics lead management", "field staff attendance"],
    h1: "Logistics: quick quotes, clear updates, fewer calls",
    intro:
      "Customers want a rate quickly and updates without calling. ScaleDesk helps logistics businesses answer enquiries in minutes, keep customers informed on WhatsApp, and manage large field teams.",
    sections: [
      {
        title: "The problem: phones that never stop",
        content:
          "Rate enquiries, “where is my shipment?” calls and driver coordination all land on the same few phones. Good leads wait while the team answers status questions.",
      },
      {
        title: "Answer rate enquiries fast",
        content:
          "LeadForGrow captures enquiries from your website, ads and WhatsApp, assigns them and reminds your team to send the quote and follow up.",
      },
      {
        title: "Shipment updates on WhatsApp",
        content:
          "Send booking, dispatch and delivery updates through approved TalkForGrow templates triggered from your system, so customers stop calling to ask.",
      },
      {
        title: "Field teams in PeopleForGrow",
        content:
          "Track attendance and leave for drivers and warehouse staff and run payroll from it.",
      },
    ],
    h2s: ["Rate enquiry follow-up", "Automated shipment updates", "Shared customer inbox", "Field team attendance", "Payroll"],
    faqs: [
      f("Can updates be sent automatically from our system?", "Yes. Your system can trigger TalkForGrow templates through webhooks or an integration we build with you."),
      f("Can customers reply to updates?", "Yes. Replies arrive in the shared inbox for your team to answer."),
      f("Do you build custom logistics software?", "Our services team builds integrations and custom tools around your operations. Talk to us about what you need."),
    ],
    relatedSlugs: ["manufacturing", "ecommerce", "enterprise"],
  }),
  industryPage({
    slug: "energy",
    title: "Energy, Solar & Utilities",
    seoTitle: "Lead Management & WhatsApp for Solar and Energy Businesses | ScaleDesk",
    metaDescription:
      "Help solar installers and energy businesses follow up site-survey leads, keep customers updated on WhatsApp and get engineering help with data and dashboards.",
    primaryKeyword: "CRM for solar companies",
    secondaryKeywords: ["solar lead management", "WhatsApp for solar installers", "energy data dashboards"],
    h1: "Energy and solar: from enquiry to installation, followed up",
    intro:
      "Solar and energy sales take weeks: an enquiry, a site survey, a quote, financing and installation. ScaleDesk keeps every step followed up and every customer informed, and our engineers can help with the data behind your operations.",
    sections: [
      {
        title: "The problem: long journeys, many hand-offs",
        content:
          "A lead becomes a site survey, a quote and an installation handled by different people. Without one record, customers chase you for updates and quotes go unanswered.",
      },
      {
        title: "One pipeline from enquiry to install",
        content:
          "LeadForGrow tracks each customer through survey, quote, finance and installation stages, with tasks for each team and reminders when a deal stalls.",
      },
      {
        title: "Keep customers informed",
        content:
          "TalkForGrow sends survey confirmations, quotes and installation updates on WhatsApp, and answers common questions about subsidies, savings and timelines with a chat flow.",
      },
      {
        title: "Data and dashboards",
        content:
          "Our services team builds data pipelines and dashboards from your systems so you can see pipeline, installations and performance in one place.",
      },
    ],
    h2s: ["Survey and quote pipeline", "WhatsApp project updates", "Subsidy and FAQ chat flows", "Installer task tracking", "Operational dashboards"],
    faqs: [
      f("Can each stage have its own team?", "Yes. Deals can be assigned to different people at each stage, with tasks and reminders."),
      f("Can customers get updates without calling?", "Yes. TalkForGrow templates send updates at each step, and customers can reply in the same chat."),
      f("Do you build dashboards?", "Yes. See our Data Pipelines service for dashboards and reporting built from your data."),
    ],
    relatedSlugs: ["manufacturing", "enterprise", "logistics"],
  }),
];

export function getIndustry(slug) {
  return INDUSTRIES.find((i) => i.slug === slug) ?? null;
}

export function getIndustrySlugs() {
  return INDUSTRIES.map((i) => i.slug);
}

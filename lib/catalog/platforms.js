/**
 * ScaleDesk platforms: the single source of truth for names, copy, prices and imagery.
 * Menus, cards, product pages, the pricing page, SEO data and the sitemap all read from here.
 *
 * Naming family: "<Function>ForGrow". Endorsement line: "by ScaleDesk".
 * NOTE(owner): names are proposals pending a proper trademark search (India IP
 * Office / WIPO / USPTO, software classes 9, 35 and 42).
 *
 * RULES for this file:
 * - Plans and prices copy each product's own public pricing page (`pricing.source`). Update them
 *   here whenever they change there (checked 10 Oct 2026).
 * - Never describe a feature the live product does not have.
 * - `photo` / feature `photo` keys point into lib/images.js. `ill-*` keys are original product
 *   illustrations; `ogPhoto` must be a raster photo (social cards cannot use SVG).
 */

const feature = (title, body, points, photo) => ({ title, body, points, photo });
const cap = (name, blurb) => ({ name, blurb });
const step = (title, body) => ({ title, body });
const faq = (question, answer) => ({ question, answer });
const plan = (name, price, blurb, features, extra = {}) => ({ name, price, blurb, features, ...extra });

const SETUP_FAQ = faq(
  "Can ScaleDesk set it up for us?",
  "Yes. You can sign up and start on your own, or our team can set it up with you: connecting your channels, importing your contacts and building the first automations around how you work."
);
const DATA_FAQ = faq(
  "Who owns our data?",
  "You do. We process your data only to run the service for you, we never sell it, and we do not use your customers' conversations to train AI models. Our Privacy Policy and Data Processing Agreement explain the details."
);

export const PLATFORMS = [
  {
    slug: "leadforgrow-crm",
    name: "LeadForGrow",
    kind: "CRM",
    accent: "#1D4B3E", // LeadForGrow brand green (from the live logo)
    mark: "crm",
    logo: { src: "/brand/products/leadforgrow.png", white: "/brand/products/leadforgrow-white.png" },
    appUrl: "https://leadforgrow.com",
    trial: { label: "Start free trial", href: "https://www.leadforgrow.com" },
    tagline: "Capture, assign and follow up every lead.",
    descriptor: "An omnichannel CRM: leads from WhatsApp, Instagram, email, ads and your website in one place.",
    metaDescription:
      "LeadForGrow is an omnichannel CRM for growing businesses: leads from WhatsApp, Instagram, email, lead ads and website forms in one pipeline, with automation and AI lead scoring.",
    panelTitle: "Close more deals",
    photo: "ill-lfg-copilot",
    ogPhoto: "prod-crm",
    channels: ["WhatsApp", "Instagram", "Email", "Lead ads", "Website forms"],
    heroTitle: "Every lead, from every channel, in one CRM",
    heroLead:
      "LeadForGrow brings enquiries from WhatsApp, Instagram, email, lead ads and your website into one pipeline, so every lead has an owner, a next step and a follow-up that never slips.",
    featuresTitle: "Built to help you close more deals",
    features: [
      feature(
        "Every lead in one place",
        "Leads from your ads, website forms, WhatsApp, Instagram and email land in one CRM with their source, an owner and a status.",
        ["Capture from forms, chats, ads and email", "Assign each lead to the right person", "See the full history for every contact"],
        "ill-lfg-sources"
      ),
      feature(
        "One inbox for every conversation",
        "Reply on WhatsApp, Instagram and email from one shared inbox, with the lead's details and deal right beside the chat.",
        ["Shared team inbox across channels", "Conversation history kept with the lead", "Hand a chat to a teammate in one click"],
        "ill-lfg-inbox"
      ),
      feature(
        "Follow-ups that never slip",
        "Set tasks and reminders, run multi-step sequences, and see every deal move through your pipeline.",
        ["Tasks, reminders and call-backs", "Automation rules and multi-step sequences", "Pipelines that show where every deal stands"],
        "ill-lfg-pipeline"
      ),
    ],
    capabilities: [
      cap("Leads and contacts", "One record for every person and company you deal with."),
      cap("Deals and pipelines", "Track every opportunity from first enquiry to closed sale."),
      cap("Tasks and reminders", "Never miss a call-back, meeting or follow-up."),
      cap("Shared inbox", "WhatsApp, Instagram and email conversations in one place."),
      cap("Automation and sequences", "Let follow-ups and lead routing run on their own."),
      cap("AI lead scoring", "See which leads are hot so your team calls them first."),
    ],
    steps: [
      step("Connect your channels", "Link your website forms, WhatsApp, Instagram, lead ads and email."),
      step("Capture and organise", "Every enquiry lands in the CRM with a source, an owner and a status."),
      step("Automate the follow-up", "Set the rules once and let reminders, sequences and replies run."),
      step("Track what works", "See which channels and campaigns bring in customers."),
    ],
    industries: ["ecommerce", "saas", "startup"],
    pricing: {
      note: "Per month, billed monthly. GST extra. Save about 23% with yearly billing. Free trial, no card needed.",
      plans: [
        plan("Starter", "₹999", "For small teams getting organised.", ["3 team members", "500 leads captured a month", "15 automation rules", "Email, WhatsApp and Instagram"]),
        plan("Growth", "₹2,499", "For teams running ads and follow-ups.", ["7 team members", "2,000 leads a month", "30 automation rules", "AI lead qualification and scoring"]),
        plan("Scale", "₹4,999", "For larger sales teams.", ["10 team members", "5,000 leads a month", "50 automation rules", "Full AI, including auto-reply"], { highlight: true }),
        plan("Enterprise", "Custom", "For high volume and custom needs.", ["Unlimited team members", "Unlimited leads and automations", "Talk to sales"]),
      ],
      source: "https://www.leadforgrow.com/pricing",
    },
    faqs: [
      faq("What is LeadForGrow?", "LeadForGrow is an omnichannel CRM by ScaleDesk Technology. It captures leads from WhatsApp, Instagram, email, lead ads and website forms, assigns them to your team and keeps every follow-up on track."),
      faq("Which channels does it bring together?", "WhatsApp, Instagram, email, lead ads and website forms. Every lead keeps its source, so you can see which channel brings customers."),
      faq("How much does it cost?", "Starter is ₹999 a month (3 team members, 500 leads a month), Growth ₹2,499 and Scale ₹4,999. Enterprise is priced to your volume. GST is extra, and yearly billing saves about 23%."),
      faq("Is there a free trial?", "Yes, and no card is needed to start."),
      faq("Can my whole team use it?", "Yes. Your team works in the same CRM, with roles and permissions so each person sees what they need. The number of seats depends on the plan."),
      faq("Can we move from spreadsheets or another CRM?", "Yes. You can import your existing contacts and leads, and our team can help you map your old fields and stages."),
      DATA_FAQ,
      SETUP_FAQ,
    ],
  },
  {
    slug: "talkforgrow",
    name: "TalkForGrow",
    kind: "Messaging",
    accent: "#1F9D55",
    mark: "talk",
    logo: { src: "/brand/products/talkforgrow.png", white: "/brand/products/talkforgrow-white.png" },
    appUrl: "https://talkforgrow.in",
    trial: { label: "Start free trial", href: "https://www.talkforgrow.in/signup" },
    tagline: "WhatsApp inbox, campaigns and automation.",
    descriptor: "Run customer conversations on WhatsApp from one shared inbox, with campaigns and automation.",
    metaDescription:
      "TalkForGrow is a WhatsApp Business platform for growing businesses: shared team inbox, approved template campaigns, no-code chat flows and AI replies. 14-day free trial.",
    panelTitle: "Talk to every customer",
    photo: "ill-tfg-chatbot",
    ogPhoto: "prod-whatsapp",
    channels: ["WhatsApp (Meta's official WhatsApp Business Platform)"],
    heroTitle: "Every WhatsApp conversation, answered and followed up",
    heroLead:
      "TalkForGrow gives your team one shared WhatsApp inbox, approved template campaigns, no-code chat flows and AI replies from your own knowledge, with a hand-over to a person whenever it matters.",
    featuresTitle: "Built to turn chats into customers",
    features: [
      feature(
        "Every chat in one shared inbox",
        "Your whole team answers customers on one WhatsApp number, so no message is missed and every conversation has an owner.",
        ["Shared team inbox", "Assign chats and add internal notes", "Full conversation history"],
        "ill-tfg-inbox"
      ),
      feature(
        "Campaigns your customers actually read",
        "Send approved WhatsApp templates to the right segment at the right time, and see who read and replied.",
        ["Approved message templates", "Broadcasts to segmented lists", "Delivery, read and reply tracking"],
        "ill-tfg-broadcast"
      ),
      feature(
        "Automation that still feels personal",
        "Build chat flows that qualify leads and answer common questions, with AI replies for the rest and a hand-over to your team.",
        ["No-code chat flows", "AI replies from your knowledge base", "Hand-over to your team"],
        "ill-tfg-flows"
      ),
    ],
    capabilities: [
      cap("Team inbox", "One WhatsApp number, your whole team answering."),
      cap("Message templates", "Create templates and submit them for Meta approval from the app."),
      cap("Broadcast campaigns", "Reach opted-in customers at once, with the right message."),
      cap("Chat flows", "Guide customers through questions and bookings automatically."),
      cap("AI replies", "Answers from your own knowledge base and hands over when needed."),
      cap("Contacts and tags", "Keep customers organised so every message is relevant."),
    ],
    steps: [
      step("Connect your WhatsApp number", "Link your number to Meta's official WhatsApp Business Platform."),
      step("Set up templates and flows", "Prepare the messages, replies and automations your customers need."),
      step("Talk to customers", "Reply, broadcast and automate from one inbox."),
      step("Review and improve", "See read and reply rates and refine your messages."),
    ],
    industries: ["ecommerce", "healthcare", "education"],
    pricing: {
      note: "Per month, billed monthly. 18% GST extra. Save 20% on yearly plans. Every plan includes every feature. Meta's own WhatsApp message charges are separate.",
      plans: [
        plan("Starter", "₹799", "For one WhatsApp number.", ["1 WhatsApp number, 3 team members", "2,000 contacts", "2,000 campaign recipients a month", "5 automation flows, 500 AI replies a month"]),
        plan("Growth", "₹1,299", "For growing teams and campaigns.", ["3 WhatsApp numbers, 8 team members", "10,000 contacts", "10,000 campaign recipients a month", "20 automation flows, 2,000 AI replies a month"], { highlight: true }),
        plan("Enterprise", "Custom", "For high volume and custom needs.", ["Unlimited numbers, seats and contacts", "Custom invoicing", "Onboarding support"]),
      ],
      trial: "14-day free trial, full product, no card needed",
      source: "https://www.talkforgrow.in/pricing",
    },
    faqs: [
      faq("What is TalkForGrow?", "TalkForGrow is a WhatsApp Business platform by ScaleDesk Technology for answering, automating and following up customer conversations from one shared inbox."),
      faq("Does it use the official WhatsApp API?", "Yes. TalkForGrow runs on Meta's official WhatsApp Business Platform. We help you connect your business number."),
      faq("How much does it cost?", "Starter is ₹799 a month and Growth ₹1,299 a month, with 20% off on yearly plans. Every plan includes every feature; they differ in limits. GST is extra, and Meta's own per-message charges are separate."),
      faq("Is there a free trial?", "Yes. A 14-day free trial of the full product, with no card needed."),
      faq("Can I send bulk messages?", "Yes, using Meta-approved message templates sent to contacts who have opted in. TalkForGrow helps you stay within WhatsApp's rules."),
      faq("Does it work with my CRM?", "TalkForGrow works with LeadForGrow, so WhatsApp conversations and leads stay connected, and with other tools through webhooks and integrations."),
      DATA_FAQ,
      SETUP_FAQ,
    ],
  },
  {
    slug: "dmforgrow",
    name: "DMForGrow",
    kind: "Social",
    accent: "#9D174D", // DMForGrow brand pink (from dmforgrow.in)
    mark: "engage",
    logo: { src: "/brand/products/dmforgrow-mark.png", white: "/brand/products/dmforgrow-mark-white.png" },
    appUrl: "https://dmforgrow.in",
    trial: { label: "Start free trial", href: "https://www.dmforgrow.in/signup" },
    tagline: "Instagram comments and DMs that turn into sales.",
    descriptor: "Turn Instagram comments and DMs into customers, from one inbox.",
    metaDescription:
      "DMForGrow is Instagram automation for growing businesses: auto-DM everyone who comments, a shared DM inbox, AI replies and lead capture. 14-day free trial.",
    panelTitle: "Turn attention into customers",
    photo: "ill-dmg-beauty",
    ogPhoto: "prod-instagram",
    channels: ["Instagram (official API, via Instagram Login)"],
    heroTitle: "Turn Instagram comments into customers",
    heroLead:
      "Someone comments “price?” on your reel. DMForGrow replies in their DMs within seconds with the price and a link, then your team takes over in one shared inbox.",
    featuresTitle: "Built to turn followers into customers",
    features: [
      feature(
        "Comment-to-DM automation",
        "Reply automatically in DMs to everyone who comments a keyword on your posts and reels, while interest is high.",
        ["Keyword triggers on posts and reels", "Instant DMs with buttons and links", "A public reply to the comment too"],
        "ill-dmg-ecommerce"
      ),
      feature(
        "One inbox for every DM",
        "See every direct message in one place, assign conversations and reply as a team without sharing the account password.",
        ["Shared DM inbox", "Assign conversations to teammates", "Conversation history in one view"],
        "ill-dmg-beauty"
      ),
      feature(
        "Every follower can become a lead",
        "Collect contact details in the DM, deliver guides and offers, and move interested people down a sales pipeline.",
        ["Lead capture in DMs", "Guides, links and offers delivered", "Segments and a sales pipeline"],
        "ill-dmg-creators"
      ),
    ],
    capabilities: [
      cap("Comment-to-DM", "Auto-DM everyone who comments your keyword."),
      cap("Automation flows", "Multi-step DM conversations that qualify and capture leads."),
      cap("Shared DM inbox", "Your team answers DMs together."),
      cap("AI replies", "Answers common questions from your own knowledge."),
      cap("Giveaways and shop", "Run giveaways and share products in the DM (Growth plan)."),
      cap("Segments and pipeline", "Group followers and track them to a sale (Growth plan)."),
    ],
    steps: [
      step("Connect your Instagram account", "Sign in with Instagram's official login. A professional account is needed."),
      step("Set up your triggers", "Choose the keywords and the DMs they send."),
      step("Engage from one inbox", "Answer DMs as a team when people reply."),
      step("Track your leads", "See which posts and conversations turn into customers."),
    ],
    industries: ["ecommerce", "startup", "education"],
    pricing: {
      note: "Per month, billed monthly. 18% GST extra. Save 20% on yearly plans. 7-day money-back guarantee on your first paid purchase.",
      plans: [
        plan("Starter", "₹799", "For one Instagram account.", ["1 Instagram account, 3 team members", "2,000 contacts", "20 comment automations, 5 flows", "500 AI replies a month"]),
        plan("Growth", "₹1,299", "Shop, giveaways and pipeline.", ["3 Instagram accounts, 8 team members", "10,000 contacts", "100 comment automations, 20 flows", "Shop, giveaways, segments, pipeline"], { highlight: true }),
        plan("Enterprise", "Custom", "For agencies and large brands.", ["Unlimited accounts, seats and contacts", "Guided onboarding and migration", "Security review and DPA"]),
      ],
      trial: "14-day free trial, no card needed",
      source: "https://www.dmforgrow.in/pricing",
    },
    faqs: [
      faq("What is DMForGrow?", "DMForGrow is an Instagram automation platform by ScaleDesk Technology. It replies in DMs to people who comment on your posts, gives your team one DM inbox and turns interested followers into leads."),
      faq("Is it safe for my Instagram account?", "DMForGrow connects through Instagram's official login and API from Meta, not through password sharing or unofficial tools, and works within Instagram's messaging rules."),
      faq("How much does it cost?", "Starter is ₹799 a month for one Instagram account and Growth is ₹1,299 a month for three, with 20% off on yearly plans. GST is extra."),
      faq("Is there a free trial?", "Yes. A 14-day free trial with no card needed, and a 7-day money-back guarantee on your first paid purchase."),
      faq("What kind of Instagram account do I need?", "A professional (business or creator) Instagram account, which you can switch to for free in the Instagram app."),
      faq("Can it create leads for my CRM?", "Yes. DMForGrow collects contact details in the DM, has its own pipeline on the Growth plan, and can pass leads to LeadForGrow."),
      DATA_FAQ,
      SETUP_FAQ,
    ],
  },
  {
    slug: "peopleforgrow",
    name: "PeopleForGrow",
    kind: "HR",
    accent: "#E58A00",
    mark: "people",
    appUrl: "https://hrm.scaledesktechnology.com",
    trial: null,
    tagline: "Attendance, payroll and the employee lifecycle.",
    descriptor: "Run attendance, leave, payroll and people operations from one place.",
    metaDescription:
      "PeopleForGrow is an HR platform for growing businesses: attendance, leave, payroll, payslips, onboarding and employee records in one system.",
    panelTitle: "Run your people operations",
    photo: "ill-pfg-attendance",
    ogPhoto: "prod-hrm",
    channels: [],
    heroTitle: "People operations, without the paperwork",
    heroLead:
      "PeopleForGrow handles attendance, leave, payroll and the whole employee lifecycle in one system, so your team spends less time on spreadsheets and more on the business.",
    featuresTitle: "Built to make people operations effortless",
    features: [
      feature(
        "Attendance you do not have to chase",
        "Record attendance and leave in one place, so managers and HR always have a clear, current picture.",
        ["Attendance and leave tracking", "Clear records for every employee", "Fewer manual spreadsheets"],
        "ill-pfg-attendance"
      ),
      feature(
        "Payroll made simple",
        "Prepare payroll from the attendance and leave you already track, and share payslips without re-entering data.",
        ["Payroll built on attendance data", "Payslips for employees", "Consistent, auditable records"],
        "ill-pfg-payroll"
      ),
      feature(
        "The whole employee lifecycle",
        "From offer to exit, keep every employee's checklists, documents and history together.",
        ["Onboarding checklists", "Employee documents and records", "Reports for HR and leadership"],
        "ill-pfg-lifecycle"
      ),
    ],
    capabilities: [
      cap("Employee records", "One profile for every person on your team."),
      cap("Attendance and leave", "Track who is working and who is away."),
      cap("Payroll", "Run payroll from the data you already have."),
      cap("Onboarding", "Welcome new hires with a clear, repeatable process."),
      cap("Documents", "Keep employee paperwork organised and easy to find."),
      cap("Reports", "See headcount, attendance and payroll at a glance."),
    ],
    steps: [
      step("Add your team", "Bring in employees and their details."),
      step("Set your policies", "Define attendance, leave and payroll rules."),
      step("Run attendance and payroll", "Let the system do the routine work."),
      step("Review your reports", "Keep leadership informed with clear reports."),
    ],
    industries: ["manufacturing", "logistics", "enterprise"],
    pricing: {
      note: "Priced for your team size. Talk to us for a quote and a demo.",
      plans: [plan("Business", "Talk to sales", "For growing teams replacing HR spreadsheets.", ["Attendance and leave", "Payroll and payslips", "Onboarding and documents", "Reports"])],
    },
    faqs: [
      faq("What is PeopleForGrow?", "PeopleForGrow is an HR platform by ScaleDesk Technology covering attendance, leave, payroll and the employee lifecycle in one system."),
      faq("Is it only for large companies?", "No. It is designed for growing businesses that want to replace HR spreadsheets with a single system."),
      faq("How is it priced?", "PeopleForGrow is priced for your team size. Talk to us and we will share a quote and give you a demo."),
      faq("Can we import our current employee data?", "Yes. We help you import employees and their details from your existing spreadsheets."),
      faq("Does it connect with other systems?", "PeopleForGrow is designed to work alongside the rest of the ForGrow suite, and we can connect it to other tools as part of setup."),
      DATA_FAQ,
      SETUP_FAQ,
    ],
  },
];

export const getPlatform = (slug) => PLATFORMS.find((p) => p.slug === slug) ?? null;

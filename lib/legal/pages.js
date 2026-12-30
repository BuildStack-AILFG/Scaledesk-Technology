import { SITE } from "../seo/config";
import { COMPANY } from "../proof";

/**
 * Legal documents for scaledesktechnology.com and the ForGrow products.
 *
 * Written for a company incorporated in India: the Digital Personal Data Protection Act, 2023
 * (DPDP Act) and its Rules, the Information Technology Act, 2000 and its Rules, and Indian contract
 * law. NOTE(owner): have counsel review before relying on these in a dispute, and fill in the
 * company facts in lib/proof.js (registered office, CIN, Grievance Officer) so they print here.
 *
 * RULE: describe only what ScaleDesk actually does today. No certifications, offices or group
 * companies that do not exist.
 */

export const LEGAL_LAST_UPDATED = "October 10, 2026";

export const LEGAL_RELATED_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "Terms of Service", href: "/legal/terms-of-service" },
  { label: "Refunds", href: "/legal/refund-policy" },
  { label: "Acceptable Use", href: "/legal/acceptable-use" },
  { label: "Cookies", href: "/legal/cookie-policy" },
  { label: "Security", href: "/legal/security" },
  { label: "Subprocessors", href: "/legal/subprocessors" },
  { label: "Data Processing", href: "/legal/data-processing" },
  { label: "Grievances", href: "/legal/grievance-redressal" },
];

const LEGAL_NAME = COMPANY.legalName || SITE.legalName;
const OFFICE = COMPANY.address ? `registered office at ${COMPANY.address}` : "registered office in India";
const PRODUCTS = "LeadForGrow, TalkForGrow, DMForGrow, PeopleForGrow and the ForGrow AI agents";
const GRIEVANCE = COMPANY.grievanceOfficer || { name: null, email: SITE.email };
const grievanceLine = () =>
  `${GRIEVANCE.name ? `${GRIEVANCE.name}, Grievance Officer` : "The Grievance Officer"}, ${LEGAL_NAME}${
    COMPANY.address ? `, ${COMPANY.address}` : ""
  }. Email: ${GRIEVANCE.email}.`;

/* ───────────────────────────────── Privacy Policy ───────────────────────────────── */

export const privacyPolicy = {
  title: "Privacy Policy",
  subtitle:
    "What personal data ScaleDesk collects through this website and our products, why we use it, who we share it with, and the rights you have under Indian law.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Privacy requests",
  intro: [
    `${LEGAL_NAME} ("ScaleDesk", "we", "us") is a company incorporated in India with its ${OFFICE}. This notice explains how we process personal data when you visit ${SITE.url.replace("https://", "")}, contact us, apply for a job, or use our products: ${PRODUCTS}.`,
    "We process personal data in line with the Digital Personal Data Protection Act, 2023 (DPDP Act) and the Information Technology Act, 2000. Where you are in another country whose law also applies, we respect those rights too.",
    "Two roles matter. For our website, sales, support, billing and hiring, ScaleDesk decides why and how data is used (a 'Data Fiduciary'). Inside our products, our business customers decide what data about their own customers goes in; there we act on their instructions as a 'Data Processor' under our Data Processing terms.",
  ],
  sections: [
    {
      id: "what-we-collect",
      title: "Personal data we collect",
      subsections: [
        {
          title: "Data you give us",
          list: [
            "Contact details when you fill in a form or write to us: name, work email, phone number, company and what you need.",
            "Account details when you sign up for a product: name, email, phone, company, password (stored only as a secure hash) and team members you invite.",
            "Billing details: billing name, address, GSTIN and payment status. Card and UPI details are handled by our payment provider; we do not store full card numbers.",
            "Job applications: name, contact details, location, education, CV, links you share and your answers.",
            "Support conversations and feedback you send us.",
          ],
        },
        {
          title: "Data created when you use the website or products",
          list: [
            "Basic technical data: IP address, browser, device, pages visited and error logs, used to run and secure the service.",
            "Product usage needed to provide the service, such as login times and actions taken in your workspace.",
            "Website analytics: we use cookieless, aggregated page-view analytics (no advertising profiles).",
          ],
        },
        {
          title: "Data our customers put into the products",
          paragraphs: [
            "Businesses use our products to talk to their own customers. Depending on the product, this can include their customers' names, phone numbers, emails, WhatsApp or Instagram messages and comments, call recordings and transcripts (ForGrow Voice Agent), lead details, and employee records (PeopleForGrow). The business that uses our product decides what goes in and is responsible for having a lawful basis and giving notice to those people. We process this data only to provide the service to that business.",
          ],
        },
      ],
    },
    {
      id: "why-we-use-it",
      title: "Why we use personal data",
      list: [
        "To reply to your enquiry, give you a demo and send you a proposal you asked for.",
        "To create and run your account and provide the product you signed up for.",
        "To bill you, keep accounting and tax records (including GST) and collect payment.",
        "To provide support, fix problems and keep the service secure, including preventing fraud and abuse.",
        "To evaluate your job application and contact you about it.",
        "To send service messages (for example security, billing or policy changes).",
        "To send product news and offers, only where you agreed or where you are an existing customer, with a one-click way to stop.",
        "To meet legal obligations and respond to lawful requests from authorities.",
      ],
    },
    {
      id: "legal-basis",
      title: "Consent and other lawful grounds",
      paragraphs: [
        "Under the DPDP Act we process your personal data on the basis of your consent, which you give for the specific purposes listed above when you submit a form, sign up or apply, or for 'legitimate uses' the Act allows, such as when you voluntarily provide data for a purpose, or to meet a legal obligation.",
        `You can withdraw consent at any time by writing to ${SITE.email} or using the unsubscribe link in our emails. Withdrawing consent does not affect processing already done, and we may need to stop providing a service that depends on it.`,
      ],
    },
    {
      id: "messaging-and-social",
      title: "WhatsApp, Instagram and other Meta data",
      paragraphs: [
        "TalkForGrow and DMForGrow connect to WhatsApp and Instagram through Meta's official platforms, only after the business owner logs in and grants permission. We access only the data needed for the features the business uses: messages, comments, profile names and handles of people who interact with that business, and the business account's own details.",
        "We do not use this data for advertising, do not sell it and do not combine it across customers. A business can disconnect its account at any time; we then stop collecting new data and delete stored messaging data as described under 'How long we keep data'.",
        `To ask for deletion of data we hold through a Meta integration, email ${SITE.email} with the subject 'Data deletion' and the account or phone number concerned, or disconnect the integration from the product settings. We confirm deletion within 30 days.`,
      ],
    },
    {
      id: "ai",
      title: "AI features",
      paragraphs: [
        "Some features (AI replies, lead scoring, the ForGrow agents) send the relevant text to an AI model provider to generate a result. We send only what is needed for that request.",
        "We do not use our customers' data, or their customers' conversations, to train AI models, and we choose providers whose terms do not allow them to train on data sent through their business APIs. The providers we use are listed on our Subprocessors page.",
        "AI output can be wrong. Products that reply automatically let the business set limits and hand conversations to a person.",
      ],
    },
    {
      id: "calls",
      title: "Calls and recordings",
      paragraphs: [
        "When a business uses the ForGrow Voice Agent, calls may be recorded and transcribed so the business can review them. The business must tell callers that the call is handled by an automated agent and may be recorded, and must follow Indian telecom rules on promotional calls (including the TRAI Do-Not-Disturb regulations).",
      ],
    },
    {
      id: "sharing",
      title: "Who we share data with",
      paragraphs: ["We do not sell personal data. We share it only with:"],
      list: [
        "Service providers who run parts of our service for us (hosting, databases, email, payments, AI models, messaging platforms), under written contracts that limit their use of the data. See the Subprocessors page.",
        "Professional advisers such as auditors, chartered accountants and lawyers, under confidentiality.",
        "A buyer or investor, if ScaleDesk is involved in a merger, acquisition or sale of assets, under confidentiality and only as needed.",
        "Authorities, when required by Indian law or a valid legal order.",
      ],
    },
    {
      id: "transfers",
      title: "Where data is stored",
      paragraphs: [
        "Some of our service providers store or process data outside India (for example in the United States, where several cloud and AI providers are based). We transfer data abroad only to countries not restricted by the Government of India under the DPDP Act, and under contracts that protect it.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep data",
      table: {
        headers: ["Data", "How long"],
        rows: [
          ["Enquiries and sales conversations", "Up to 24 months after our last contact, unless you become a customer"],
          ["Customer account and workspace data", "While your account is active, then deleted within 90 days of closure (you can export before closing)"],
          ["Messages and data from WhatsApp, Instagram or other integrations", "While the integration is connected; deleted within 30 days of disconnection or a deletion request"],
          ["Call recordings and transcripts", "As set by the business using the Voice Agent, and no longer than its account"],
          ["Invoices and billing records", "8 years, as Indian tax and company law require"],
          ["Job applications", "12 months after the role closes, unless you agree to be considered for future roles"],
          ["Security and server logs", "Up to 180 days"],
        ],
      },
    },
    {
      id: "your-rights",
      title: "Your rights",
      paragraphs: ["Under the DPDP Act you can:"],
      list: [
        "Ask for a summary of the personal data we process about you and how we process it.",
        "Ask us to correct, complete, update or erase your personal data.",
        "Withdraw consent you gave, as easily as you gave it.",
        "Nominate another person to exercise your rights if you die or become unable to.",
        "Raise a grievance with us, and if you are not satisfied with our response, complain to the Data Protection Board of India.",
      ],
      subsections: [
        {
          title: "How to use your rights",
          paragraphs: [
            `Email ${SITE.email}. We may ask you to confirm your identity. We reply within 30 days. If your data is in a product account run by one of our business customers, we will pass your request to that business, as they control it.`,
          ],
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      paragraphs: [
        "Our website and products are for businesses and are not meant for anyone under 18. We do not knowingly collect personal data of children. If you believe a child has given us personal data, write to us and we will delete it.",
      ],
    },
    {
      id: "security",
      title: "How we protect data",
      paragraphs: [
        "We use reasonable security safeguards, including encryption in transit, access limited to people who need it, hashed passwords and regular updates. No system is perfectly secure; if a personal data breach happens we will inform the Data Protection Board of India and affected people as the law requires. See our Security page.",
      ],
      link: { label: "Read our Security page", href: "/legal/security" },
    },
    {
      id: "grievance",
      title: "Grievance Officer",
      paragraphs: [
        `For any concern about how we handle personal data, contact: ${grievanceLine()} We acknowledge grievances within 48 hours and resolve them within 30 days.`,
      ],
      link: { label: "How we handle grievances", href: "/legal/grievance-redressal" },
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: [
        "We will update this page when our practices change and show the new date at the top. For important changes affecting customers, we will also tell you by email or in the product before they take effect.",
      ],
    },
  ],
};

/* ───────────────────────────────── Terms of Service ───────────────────────────────── */

export const termsOfService = {
  title: "Terms of Service",
  subtitle:
    "The agreement between you and ScaleDesk for using our website and products, and the basis for any custom work we do for you.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Questions about these terms",
  intro: [
    `These Terms are an agreement between you and ${LEGAL_NAME}, a company incorporated in India ("ScaleDesk"). They apply when you use our website or any of our products: ${PRODUCTS} (together, the "Services"). If you accept them for a business, you confirm you are authorised to bind that business, and "you" means that business.`,
    "If we have signed a separate order form, proposal or statement of work with you, that document applies together with these Terms, and wins if the two conflict.",
  ],
  sections: [
    {
      id: "accounts",
      title: "Accounts",
      list: [
        "You must be at least 18 and able to enter a binding contract under Indian law.",
        "Give accurate sign-up and billing details and keep them up to date.",
        "Keep your login details secret. You are responsible for what happens under your account and your team members' accounts. Tell us immediately at " + SITE.email + " if you suspect misuse.",
      ],
    },
    {
      id: "plans-and-trials",
      title: "Plans, free trials and renewals",
      list: [
        "Plans, limits and prices are shown on each product's pricing page or in your order form.",
        "Free trials last for the period shown. At the end of a trial you can choose a paid plan; we will not charge you automatically unless you added a payment method and chose to continue.",
        "Paid plans renew automatically for the same period (monthly or yearly) until you cancel. You can cancel any time; the plan stays active until the end of the period you paid for.",
        "We may change prices for future periods with at least 30 days' notice. The change applies from your next renewal.",
      ],
    },
    {
      id: "fees",
      title: "Fees, taxes and invoices",
      list: [
        "Prices are in Indian rupees and exclude GST and other applicable taxes, which are added to your invoice.",
        "Some costs come from third parties and are billed separately, for example Meta's charges for WhatsApp message categories.",
        "If a payment fails or an invoice is unpaid for 15 days after its due date, we may limit or suspend paid features after giving you notice.",
        "Refunds are covered by our Refund and Cancellation Policy.",
      ],
    },
    {
      id: "your-data",
      title: "Your data",
      paragraphs: [
        "You own the data you and your customers put into the Services (\"Customer Data\"). You give us permission to process it only to provide, secure and support the Services for you, as described in our Privacy Policy and Data Processing terms. We never sell Customer Data and do not use it to train AI models.",
        "You are responsible for having the right to use Customer Data, including the consent of your own customers where required (for example opt-in before sending WhatsApp messages), and for the notices you give them.",
        "You can export your data while your account is active. After your account closes we delete Customer Data within 90 days, except what we must keep by law.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      paragraphs: [
        "You must follow our Acceptable Use Policy. In short: no spam, no messages to people who have not opted in, no breaking WhatsApp, Instagram or other platform rules, no unlawful, misleading or harmful content, and no attempts to break or overload the Services.",
      ],
      link: { label: "Read the Acceptable Use Policy", href: "/legal/acceptable-use" },
    },
    {
      id: "third-party-platforms",
      title: "WhatsApp, Instagram and other platforms",
      paragraphs: [
        "Some features depend on third-party platforms such as Meta (WhatsApp and Instagram), telecom operators and payment providers. Your use of those platforms is also governed by their terms. They may change their rules, prices or availability, approve or reject your templates, or limit or block your account; ScaleDesk does not control this and is not responsible for their decisions, though we will help you where we can.",
      ],
    },
    {
      id: "ai-features",
      title: "AI features",
      paragraphs: [
        "AI replies, scoring and agents generate output automatically and can be inaccurate or incomplete. You decide where to use them and what limits to set, and you are responsible for reviewing important output before relying on it. Do not use AI features for decisions with legal or similarly significant effects on people without human review.",
      ],
    },
    {
      id: "custom-work",
      title: "Custom software and implementation work",
      paragraphs: [
        "For custom development or implementation, the scope, timeline, price and acceptance steps are set out in the proposal or statement of work. Unless that document says otherwise, you own the custom code we write specifically for you once it is paid for, and ScaleDesk keeps ownership of its products, pre-existing tools and reusable components, which you may use as part of the delivered work.",
      ],
    },
    {
      id: "our-ip",
      title: "Our intellectual property",
      paragraphs: [
        "The Services, our software, designs and brand names (including ScaleDesk, LeadForGrow, TalkForGrow, DMForGrow, PeopleForGrow and ForGrow AI) belong to ScaleDesk. We give you a limited, non-exclusive, non-transferable right to use the Services during your subscription. You may not copy, resell, reverse engineer or build a competing product from them. If you send us feedback, we may use it freely.",
      ],
    },
    {
      id: "availability",
      title: "Availability and support",
      paragraphs: [
        "We work to keep the Services available and fix problems quickly, but they may sometimes be unavailable for maintenance or because of events outside our control. Support is available by email and in the product during Indian business hours; specific service levels apply only if they are written in your order form.",
      ],
    },
    {
      id: "warranties",
      title: "Disclaimers",
      paragraphs: [
        "Apart from what these Terms expressly promise, the Services are provided 'as is'. To the extent Indian law allows, we do not give other warranties, such as that the Services will meet every need, be error-free, or that any marketing or sales result will be achieved.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      paragraphs: [
        "To the extent the law allows, neither party is liable for indirect or consequential losses, such as lost profits, revenue or goodwill. ScaleDesk's total liability for all claims relating to the Services is limited to the fees you paid us for the Services in the 12 months before the event that caused the claim. These limits do not apply to a party's fraud, wilful misconduct, or your payment obligations, or where the law does not allow them.",
      ],
    },
    {
      id: "indemnity",
      title: "Indemnity",
      paragraphs: [
        "You will defend and compensate ScaleDesk against claims by third parties arising from Customer Data, the messages you send through the Services, or your breach of these Terms or the Acceptable Use Policy.",
      ],
    },
    {
      id: "termination",
      title: "Suspension and termination",
      list: [
        "You can stop using the Services and cancel at any time.",
        "We may suspend an account immediately if it is being used for spam, fraud or illegal activity, or puts the Services or other customers at risk, and will tell you why.",
        "Either party may end the agreement if the other seriously breaches it and does not fix the breach within 15 days of written notice.",
        "Sections that by their nature should continue (fees owed, data, intellectual property, liability, indemnity, disputes) survive termination.",
      ],
    },
    {
      id: "law-and-disputes",
      title: "Governing law and disputes",
      paragraphs: [
        "These Terms are governed by the laws of India.",
        `If a dispute arises, both parties will first try to resolve it in good faith within 30 days of written notice. If it is not resolved, it will be referred to arbitration by a sole arbitrator appointed by mutual agreement under the Arbitration and Conciliation Act, 1996. The seat and venue of arbitration will be ${
          COMPANY.city || "the city of ScaleDesk's registered office"
        }, and the proceedings will be in English. Subject to this, the courts at ${
          COMPANY.city || "the city of ScaleDesk's registered office"
        } have exclusive jurisdiction.`,
      ],
    },
    {
      id: "general",
      title: "General",
      list: [
        "We may update these Terms. We will give at least 30 days' notice of material changes to paying customers; continuing to use the Services after that means you accept them.",
        "Neither party is responsible for delays caused by events beyond its reasonable control.",
        "You may not transfer this agreement without our written consent; we may transfer it to a successor of our business.",
        "If any part of these Terms is unenforceable, the rest still applies.",
      ],
    },
  ],
};

/* ───────────────────────────── Refund and Cancellation ───────────────────────────── */

export const refundPolicy = {
  title: "Refund and Cancellation Policy",
  subtitle: "How to cancel a subscription, when you can get a refund, and how long refunds take.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Billing questions",
  intro: [
    "This policy applies to subscriptions to LeadForGrow, TalkForGrow, DMForGrow and PeopleForGrow bought from ScaleDesk. Custom work and AI-agent projects follow the payment terms in their proposal or order form.",
  ],
  sections: [
    {
      id: "cancel",
      title: "Cancelling",
      list: [
        "You can cancel any time from your account settings, or by emailing us from the account owner's email address.",
        "Your plan stays active until the end of the period you have paid for. You will not be charged again.",
        "Export any data you want to keep before the period ends. After your account closes, data is deleted within 90 days.",
      ],
    },
    {
      id: "trials",
      title: "Free trials",
      paragraphs: ["Free trials are free. You are not charged unless you choose a paid plan."],
    },
    {
      id: "refunds",
      title: "When we refund",
      list: [
        "Money-back period: if a product offers a money-back guarantee on its pricing page (for example DMForGrow's 7 days on the first paid purchase), we refund that first payment in full if you ask within that period.",
        "Duplicate or wrong charges: refunded in full.",
        "Service failure: if a paid feature was unavailable for a long period because of a problem on our side, we refund or credit the affected part of the fee.",
        "Otherwise, payments for a period already started are not refundable, including unused days or unused message credits, and yearly plans are not refunded part-way.",
      ],
    },
    {
      id: "third-party",
      title: "Third-party charges",
      paragraphs: [
        "Charges paid to third parties, such as Meta's WhatsApp message charges or payment-gateway fees, are not refundable by ScaleDesk.",
      ],
    },
    {
      id: "how-long",
      title: "How refunds are paid",
      paragraphs: [
        `Email ${SITE.email} with your account email and invoice number. Approved refunds go back to the original payment method within 7 to 10 working days; your bank may take a few more days to show it. GST is refunded or adjusted through a credit note as the law allows.`,
      ],
    },
  ],
};

/* ───────────────────────────────── Acceptable Use ───────────────────────────────── */

export const acceptableUse = {
  title: "Acceptable Use Policy",
  subtitle: "What you may and may not do with ScaleDesk products, especially when messaging, calling or using AI.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Report misuse",
  intro: [
    "Our products send messages and make calls on behalf of businesses. To keep your customers, your accounts and our platform safe, everyone using the Services must follow these rules. Breaking them can lead to suspension under our Terms of Service.",
  ],
  sections: [
    {
      id: "messaging",
      title: "Messaging and consent",
      list: [
        "Message people on WhatsApp only after they have opted in to hear from your business, and honour opt-outs immediately.",
        "Use approved message templates for WhatsApp messages outside the 24-hour customer-service window, and follow Meta's WhatsApp Business and Commerce policies.",
        "On Instagram, follow Meta's Platform Terms and Community Guidelines. Automated DMs must answer people who engaged with you; do not send unsolicited bulk DMs.",
        "Do not buy, rent or scrape contact lists.",
      ],
    },
    {
      id: "calls",
      title: "Calls",
      list: [
        "Follow the TRAI Telecom Commercial Communications Customer Preference Regulations, including the Do-Not-Disturb registry for promotional calls.",
        "Tell callers they are speaking to an automated agent when the Voice Agent handles a call, and that the call may be recorded.",
        "Call only at reasonable hours.",
      ],
    },
    {
      id: "content",
      title: "Content you must not send or store",
      list: [
        "Anything illegal in India, or in the recipient's country.",
        "Fraud, phishing, fake offers, impersonation of another person or brand, or misleading claims.",
        "Content that harasses, threatens or discriminates, or sexual content involving minors.",
        "Malware or links to it.",
        "Content that infringes someone else's copyright, trademark or privacy.",
        "Sensitive categories (such as health, financial or government ID data) unless you have a lawful basis and need, and you protect it appropriately.",
      ],
    },
    {
      id: "ai",
      title: "AI features",
      list: [
        "Do not use AI agents to make decisions with legal or similarly significant effects on people without human review.",
        "Do not configure agents to pretend to be a human when asked, or to give medical, legal or financial advice as if from a licensed professional.",
        "Set limits and hand-over rules appropriate to your business.",
      ],
    },
    {
      id: "platform",
      title: "Protecting the platform",
      list: [
        "Do not try to access other customers' data, probe for vulnerabilities without permission, or bypass usage limits.",
        "Do not overload the Services or use them to attack other systems.",
        "Do not resell or share accounts without our written agreement.",
      ],
    },
    {
      id: "reporting",
      title: "Reporting misuse",
      paragraphs: [
        `If you receive unwanted messages or calls sent through our products, or see misuse, email ${SITE.email} with the details. Security issues go to security@scaledesktechnology.com.`,
      ],
    },
  ],
};

/* ───────────────────────────────── Cookie Policy ───────────────────────────────── */

export const cookiePolicy = {
  title: "Cookie Policy",
  subtitle: "Exactly what our website stores in your browser, and why.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Cookie questions",
  intro: [
    "We keep this short because we keep cookies to a minimum. Our marketing website does not use advertising or cross-site tracking cookies, and we do not show a cookie banner because we do not set any non-essential cookies.",
  ],
  sections: [
    {
      id: "what-we-use",
      title: "What we use",
      table: {
        headers: ["Item", "Purpose", "Type", "How long"],
        rows: [
          ["Sign-in session (careers applicant portal, staff portals)", "Keeps you signed in after you log in", "Strictly necessary cookie", "Until you sign out or it expires"],
          ["Vercel Web Analytics", "Counts page views and clicks in aggregate so we can improve the site. It does not use cookies or build a profile of you", "Cookieless analytics", "Not stored in your browser"],
          ["Chat widget (our own TalkForGrow widget)", "Lets you start a chat with us and remembers the open conversation", "Functional (browser storage)", "Until you clear it"],
        ],
      },
    },
    {
      id: "products",
      title: "Inside our products",
      paragraphs: [
        "Once you sign in to LeadForGrow, TalkForGrow, DMForGrow or PeopleForGrow, the product uses strictly necessary cookies or browser storage to keep you signed in and remember settings such as your theme. They are not used for advertising.",
      ],
    },
    {
      id: "control",
      title: "Your choices",
      paragraphs: [
        "You can block or delete cookies and browser storage in your browser settings. Blocking strictly necessary items will sign you out of portals and products. If we ever add non-essential cookies, we will ask for your consent first and update this page.",
      ],
    },
  ],
};

/* ───────────────────────────────── Security ───────────────────────────────── */

export const securityPage = {
  title: "Security",
  subtitle: "How we protect your data today, and how to report a vulnerability.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: "security@scaledesktechnology.com",
  contactLabel: "Report a vulnerability",
  highlights: [
    { title: "Encrypted in transit", description: "Our websites and products are served only over HTTPS (TLS), with HSTS on." },
    { title: "Least-privilege access", description: "Only people who need production access have it, and it is removed when they leave." },
    { title: "Hashed passwords", description: "Passwords are stored as one-way hashes, never in plain text." },
    { title: "Isolated customer data", description: "Each customer's workspace data is kept separate inside our multi-tenant products." },
  ],
  intro: [
    "We are a growing company and say plainly what we do today. We do not currently hold a formal certification such as SOC 2 or ISO 27001. If your procurement needs a security questionnaire, we will answer it honestly.",
  ],
  sections: [
    {
      id: "infrastructure",
      title: "Infrastructure",
      list: [
        "Hosted with established cloud providers (see Subprocessors), which run their own physically secured data centres.",
        "Encryption in transit (HTTPS/TLS) for all traffic, with HSTS on our websites, and encryption at rest where our providers offer it.",
        "Secrets such as access tokens for connected WhatsApp and Instagram accounts are stored encrypted.",
      ],
    },
    {
      id: "application",
      title: "Application security",
      list: [
        "Changes are tested before they are released to production.",
        "Role-based permissions inside the products so each team member sees only what they need.",
        "Protection against common web attacks: input validation, escaping output and security headers, including a Content-Security-Policy.",
        "Dependencies are kept up to date and known vulnerabilities are fixed.",
      ],
    },
    {
      id: "access",
      title: "People and access",
      list: [
        "Production access is limited to the engineers who need it.",
        "Access is reviewed regularly and removed promptly when someone changes role or leaves.",
        "Team members are bound by confidentiality obligations.",
      ],
    },
    {
      id: "incidents",
      title: "If something goes wrong",
      paragraphs: [
        "We investigate security incidents promptly, contain and fix them, and tell affected customers without undue delay. Where personal data is affected, we notify the Data Protection Board of India and affected people as the DPDP Act requires, and report to CERT-In within the time the law sets.",
      ],
    },
    {
      id: "report",
      title: "Report a vulnerability",
      paragraphs: [
        "If you think you have found a security issue in our websites or products, email security@scaledesktechnology.com with enough detail for us to reproduce it. Please do not access other people's data, disrupt the service or make the issue public before we have had a reasonable time to fix it. We will acknowledge your report within 3 working days and keep you updated. Our security.txt file is at /.well-known/security.txt.",
      ],
      link: { label: "View security.txt", href: "/.well-known/security.txt", external: true },
    },
  ],
};

/* ───────────────────────────────── Subprocessors ───────────────────────────────── */

export const subprocessors = {
  title: "Subprocessors",
  subtitle: "Third-party companies that process personal data for us while we run the website and products.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Questions about subprocessors",
  intro: [
    "We use the following providers. Each has a contract with us (or accepted terms) that limits its use of data to providing its service. We will update this page before adding a new provider that processes customer personal data; customers can email us to be notified of changes.",
  ],
  sections: [
    {
      id: "list",
      title: "Current subprocessors",
      table: {
        headers: ["Provider", "What it does for us", "Where it is based"],
        rows: [
          ["Vercel Inc.", "Website and web-app hosting, content delivery, cookieless analytics", "United States (global edge network)"],
          ["Railway Corp.", "Application and database hosting for some products", "United States"],
          ["MongoDB, Inc. (Atlas)", "Managed database", "United States (cloud regions)"],
          ["Meta Platforms, Inc.", "WhatsApp Business Platform and Instagram APIs used by TalkForGrow, DMForGrow and LeadForGrow", "United States / Ireland"],
          ["Razorpay Software Pvt. Ltd.", "Payments and payment links", "India"],
          ["AI model providers (Anthropic, OpenAI, Groq; the provider depends on the feature and the customer's setting)", "Generating AI replies, summaries and scores", "United States"],
          ["Email delivery provider (Resend or the customer's own SMTP)", "Sending account and notification emails", "United States"],
        ],
      },
    },
  ],
};

/* ───────────────────────────────── Data Processing ───────────────────────────────── */

export const dataProcessing = {
  title: "Data Processing Terms",
  subtitle: "How ScaleDesk processes your customers' personal data on your behalf when you use our products.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: SITE.email,
  contactLabel: "Request a signed DPA",
  intro: [
    "These terms form part of our Terms of Service. When you (our customer) use our products to handle personal data of your own customers, leads or employees, you are the Data Fiduciary and ScaleDesk is your Data Processor under the DPDP Act. If you need a countersigned Data Processing Agreement, email us and we will send one.",
  ],
  sections: [
    {
      id: "instructions",
      title: "We process only on your instructions",
      paragraphs: [
        "We process Customer Personal Data only to provide the Services you use, as you configure them, and as the law requires. We do not sell it, use it for our own marketing, or use it to train AI models.",
      ],
    },
    {
      id: "your-duties",
      title: "Your responsibilities",
      list: [
        "Give notice to the people whose data you put into the products and have a valid basis, such as their consent or opt-in, for messaging them.",
        "Respond to their requests to access, correct or erase data; the products give you the tools, and we will help when asked.",
        "Only put in the data you need.",
      ],
    },
    {
      id: "our-duties",
      title: "Our commitments",
      list: [
        "Keep the data confidential and limit access to people who need it.",
        "Apply the safeguards described on our Security page.",
        "Use only the subprocessors listed on our Subprocessors page, under written terms at least as protective as these.",
        "Tell you without undue delay after becoming aware of a personal data breach affecting your data, and help you meet your notification duties.",
        "Help you answer data-principal requests and regulators, as reasonably needed.",
        "Delete your Customer Personal Data within 90 days after your account ends, unless the law requires us to keep it, and give you a way to export it before that.",
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      paragraphs: [
        "Some subprocessors are outside India. We transfer data only to countries not restricted by the Government of India, under contracts that protect it.",
      ],
    },
  ],
};

/* ───────────────────────────────── Grievance redressal ───────────────────────────────── */

export const grievancePage = {
  title: "Grievance Redressal",
  subtitle: "How to raise a complaint about our products, content or the way we handle personal data.",
  lastUpdated: LEGAL_LAST_UPDATED,
  contactEmail: GRIEVANCE.email,
  contactLabel: "Write to the Grievance Officer",
  intro: [
    "As required by the Information Technology Act, 2000, its Rules, and the Digital Personal Data Protection Act, 2023, ScaleDesk has a Grievance Officer who handles complaints from users and from people whose data is processed through our products.",
  ],
  sections: [
    {
      id: "officer",
      title: "Grievance Officer",
      paragraphs: [grievanceLine()],
    },
    {
      id: "how",
      title: "How to raise a grievance",
      list: [
        "Email the Grievance Officer with your name, contact details and a clear description of the issue.",
        "If it concerns a specific product account, message or call, include the account name, phone number or link and the date.",
        "If you are asking about your personal data, say what you want us to do (for example access, correct or erase it).",
      ],
    },
    {
      id: "timelines",
      title: "What happens next",
      list: [
        "We acknowledge your grievance within 48 hours.",
        "We resolve it within 30 days, and tell you what we did.",
        "If the data belongs to one of our business customers, we pass your request to them and help them respond.",
        "If you are not satisfied with our response on a personal data matter, you can complain to the Data Protection Board of India.",
      ],
    },
  ],
};

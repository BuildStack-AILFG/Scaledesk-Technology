/**
 * Longer glossary explanations, keyed by the slug in lib/seo/glossary.js.
 * `body`: plain-English paragraphs. `examples`: where it shows up in a growing business.
 * `scaledesk`: how it relates to our products or services (honest, no claims we cannot show).
 */
export const GLOSSARY_DETAILS = {
  "product-engineering": {
    body: [
      "Product engineering is more than writing code. It covers deciding what to build, designing it so people can use it, building it in a way that can grow, releasing it safely and then improving it based on how customers actually use it.",
      "The difference from a one-off project is ownership: a product team keeps measuring and improving the product after launch, instead of handing it over and walking away.",
    ],
    examples: [
      "A startup turning an idea into a first version real users can try.",
      "A business turning an internal tool into a product it can sell.",
      "A company rebuilding an old system so it can add features faster.",
    ],
    scaledesk:
      "ScaleDesk builds its own products (LeadForGrow, TalkForGrow, DMForGrow, PeopleForGrow) this way, and our services team applies the same approach to software we build for clients.",
  },
  "ai-automation": {
    body: [
      "AI automation uses AI models to handle work that used to need a person reading or deciding something: understanding a customer's message, sorting a document, drafting a reply or picking the next step in a process.",
      "Classic automation follows fixed rules (“if the form says X, do Y”). AI automation can handle messy input, such as a WhatsApp message written in Hinglish, and still route it correctly. The best setups combine both and keep a person in the loop for anything important.",
    ],
    examples: [
      "Reading an incoming message and deciding whether it is a sales enquiry, a complaint or an order question.",
      "Drafting replies from a company's own price list and FAQs.",
      "Scoring leads so the sales team calls the most likely buyers first.",
    ],
    scaledesk:
      "AI replies in TalkForGrow and DMForGrow, AI lead scoring in LeadForGrow and the ForGrow AI agents are practical examples. Our services team also builds custom AI automation.",
  },
  "ai-agents": {
    body: [
      "An AI agent is software that uses an AI model to work towards a goal: it can read a situation, decide what to do, use tools (look up a record, send a message, book a slot) and check the result, rather than only answering one question.",
      "Useful business agents are narrow and supervised. They work within rules you set, log what they did, and hand over to a person when a conversation needs judgement or the stakes are high.",
    ],
    examples: [
      "A sales agent that replies to every new lead within minutes and books a meeting.",
      "A voice agent that answers calls after hours and schedules appointments.",
      "A finance agent that sends invoices and polite payment reminders.",
    ],
    scaledesk:
      "ForGrow AI is ScaleDesk's family of agents for voice, sales, support, finance, hiring and marketing, each with clear boundaries and human hand-over.",
  },
  "cloud-native": {
    body: [
      "Cloud native describes software designed to run in the cloud from the start: split into services that can be deployed and scaled independently, packaged in containers or run as managed functions, and released often through automated pipelines.",
      "The benefit for a growing business is that the system can handle more users without a rebuild, and new features can ship without long downtime.",
    ],
    examples: [
      "An app that scales up during a sale and back down afterwards.",
      "Releasing updates several times a week without taking the site down.",
    ],
    scaledesk: "Our Cloud-Native Development and Cloud Infrastructure services design and run systems this way.",
  },
  microservices: {
    body: [
      "Microservices is a way of structuring software as a set of small services, each responsible for one job (payments, notifications, search) and talking to the others through APIs.",
      "It helps large teams work independently and scale busy parts of a system on their own, but adds complexity. Many growing products are better off starting with a well-organised single application and splitting it later.",
    ],
    examples: [
      "Separating a busy notification service so it does not slow down checkout.",
      "Letting two teams release their parts of a product independently.",
    ],
    scaledesk: "We help clients decide whether microservices are worth it, and build them when they are.",
  },
  "mvp-development": {
    body: [
      "An MVP (minimum viable product) is the smallest version of a product that real customers can use and that tests whether the idea is worth pursuing.",
      "A good MVP is small but not sloppy: it solves one problem well, is built so it can grow, and is measured so you learn from real use instead of opinions.",
    ],
    examples: [
      "A booking flow for one city before expanding nationally.",
      "A WhatsApp-first ordering service before building a full app.",
    ],
    scaledesk: "Our MVP Development service builds first versions in short cycles, with code the founder owns.",
  },
  "digital-transformation": {
    body: [
      "Digital transformation means changing how a business works using technology, not just buying software. It usually starts with one painful process, such as following up leads or running payroll, and replaces paper, spreadsheets and phone tag with a system everyone uses.",
      "The hard part is adoption: the new way has to be easier than the old one, and people need training and a reason to switch.",
    ],
    examples: [
      "Moving lead tracking from notebooks and spreadsheets to a CRM.",
      "Replacing attendance registers with an HR system and payslips.",
      "Answering customers on WhatsApp from a shared inbox instead of personal phones.",
    ],
    scaledesk:
      "ScaleDesk products are often the first step: LeadForGrow for sales, TalkForGrow and DMForGrow for customer conversations, PeopleForGrow for HR, with our team helping you roll them out.",
  },
  "enterprise-software": {
    body: [
      "Enterprise software is software built for organisations rather than individuals: many users with different roles, permissions, approval steps, integrations with other systems, audit trails and reliability requirements.",
      "Today, many of those capabilities are available to growing businesses too, through SaaS products priced per month instead of large up-front licences.",
    ],
    examples: [
      "A CRM with roles for sales reps, managers and admins.",
      "An HR system connected to payroll and accounting.",
    ],
    scaledesk: "Our Enterprise Software Development service builds and integrates these systems for larger organisations.",
  },
  "lead-scoring": {
    body: [
      "Lead scoring ranks your leads by how likely they are to buy, so your team spends time on the best ones first. Scores can come from simple rules (budget, location, what they asked about) or from AI that looks at the conversation and behaviour.",
      "A useful score is simple enough to trust, and is checked against real outcomes: do high-scoring leads actually close more often?",
    ],
    examples: [
      "Marking leads who asked for a price and a demo as hot.",
      "Lowering the score of leads who have not replied in two weeks.",
    ],
    scaledesk: "LeadForGrow includes AI lead qualification and scoring on its Growth plan and above.",
  },
  hrms: {
    body: [
      "An HRMS (human resource management system) keeps employee records and runs people processes in one place: attendance and leave, payroll and payslips, onboarding, documents and reports.",
      "For a growing business, the main win is replacing scattered spreadsheets and registers with one accurate record that managers, HR and employees can all see.",
    ],
    examples: [
      "Calculating payroll from the attendance and leave already recorded.",
      "Giving employees their payslips and leave balance without asking HR.",
    ],
    scaledesk: "PeopleForGrow is ScaleDesk's HR platform, and our HRMS Development service builds custom HR systems.",
  },
  devops: {
    body: [
      "DevOps is a way of working where the people who build software also own how it is released and run. It relies on automation: automated tests, automated deployments and monitoring that alerts the team when something breaks.",
      "The result is smaller, safer releases more often, and faster recovery when problems happen.",
    ],
    examples: ["Every code change is tested and deployed automatically.", "An alert fires when error rates rise, before customers complain."],
    scaledesk: "Our DevOps service sets up these pipelines and monitoring for clients.",
  },
  "machine-learning": {
    body: [
      "Machine learning is a branch of AI where software learns patterns from examples instead of being programmed with every rule. Given enough past data, a model can predict, classify or recommend.",
      "Large language models, which power most of today's AI chat and writing tools, are a kind of machine learning trained on huge amounts of text.",
    ],
    examples: ["Predicting which leads will convert.", "Recognising the intent of a customer's message.", "Forecasting demand from past sales."],
    scaledesk: "AI features across ForGrow products use machine-learning models; our AI Development service builds custom models and AI features.",
  },
  saas: {
    body: [
      "SaaS (software as a service) is software you use in the browser or an app and pay for by subscription, instead of installing and maintaining it yourself. The provider hosts it, keeps it secure and ships updates.",
      "For businesses it means starting quickly, paying monthly and always having the latest version; for builders it means designing one system that serves many customers safely.",
    ],
    examples: ["A CRM you sign up for and use the same day.", "A WhatsApp inbox your whole team shares without installing anything."],
    scaledesk:
      "All ScaleDesk products are SaaS, priced monthly in rupees. Our SaaS Development service helps others build SaaS products.",
  },
  "api-development": {
    body: [
      "An API (application programming interface) is how two pieces of software talk to each other. API development means designing and building those connections so they are reliable, secure and easy for other developers to use.",
      "Most modern integrations, such as sending a lead from a website form into a CRM or triggering a WhatsApp message from a store, are API calls.",
    ],
    examples: ["Sending website form leads into a CRM.", "Triggering an order-update message when a shipment leaves the warehouse."],
    scaledesk: "ForGrow products connect to other tools through APIs and webhooks, and our API Development service builds custom integrations.",
  },
  "revenue-intelligence": {
    body: [
      "Revenue intelligence means using the data you already have, such as leads, conversations, deals and payments, to see what is actually driving revenue and where it is leaking.",
      "In practice it answers questions like: which channel brings customers, not just clicks? Which leads are going cold right now? Where do deals get stuck?",
    ],
    examples: ["Comparing ad campaigns by revenue, not by leads.", "A daily list of leads waiting too long for a reply."],
    scaledesk: "LeadForGrow keeps the source and history of every lead, so these questions can be answered from one place.",
  },
};

/**
 * Career content for the explorer. This file is the single source of truth:
 * edit the text here and the form and results page update automatically.
 * In Phase 3 this content can move into a database.
 */

export const levels = [
  {
    id: "entry",
    label: "Entry level",
    focus:
      "Learn the fundamentals, build a track record of reliable delivery and find people who will vouch for you.",
  },
  {
    id: "manager",
    label: "Manager level",
    focus:
      "Shift from doing the work to getting it done through others: hiring, coaching and prioritising.",
  },
  {
    id: "leadership",
    label: "Leadership level",
    focus:
      "Own a strategy and a budget, align with other departments and develop the managers below you.",
  },
  {
    id: "c-level",
    label: "C-level",
    focus:
      "Set the direction for the whole organisation, represent it externally and answer to the board.",
  },
] as const;

export type LevelId = (typeof levels)[number]["id"];

export const skillFocuses = [
  { id: "required", label: "Skills required" },
  { id: "develop", label: "Skills to develop" },
] as const;

export type SkillFocusId = (typeof skillFocuses)[number]["id"];

export type Sector = {
  id: string;
  name: string;
  summary: string;
  /** A typical job title at each level, in the same order as `levels`. */
  roles: Record<LevelId, string>;
  skillsRequired: string[];
  skillsToDevelop: string[];
  trends: string[];
};

export const sectors: Sector[] = [
  {
    id: "finance",
    name: "Finance",
    summary: "Plan, track and protect the money that keeps an organisation running.",
    roles: { entry: "Financial Analyst", manager: "Finance Manager", leadership: "Head of FP&A", "c-level": "Chief Financial Officer" },
    skillsRequired: ["Financial modelling in Excel", "Accounting principles", "Attention to detail", "Clear reporting"],
    skillsToDevelop: ["Business partnering", "Data tools such as SQL or Power BI", "Commercial judgement"],
    trends: ["Automation is taking over routine bookkeeping, so analysis and advice matter more.", "Sustainability reporting is creating new finance roles."],
  },
  {
    id: "sales",
    name: "Sales",
    summary: "Find customers, understand what they need and turn conversations into revenue.",
    roles: { entry: "Sales Development Representative", manager: "Account Manager", leadership: "VP of Sales", "c-level": "Chief Revenue Officer" },
    skillsRequired: ["Active listening", "Resilience", "Clear written and spoken communication", "CRM discipline"],
    skillsToDevelop: ["Negotiation", "Forecasting", "Industry knowledge of your buyers"],
    trends: ["Buyers research online before talking to sales, so consultative selling wins.", "AI tools are speeding up prospecting and call preparation."],
  },
  {
    id: "marketing",
    name: "Marketing",
    summary: "Shape how people discover, understand and choose a product or brand.",
    roles: { entry: "Marketing Executive", manager: "Marketing Manager", leadership: "Head of Marketing", "c-level": "Chief Marketing Officer" },
    skillsRequired: ["Copywriting", "Understanding of customer segments", "Campaign planning", "Basic analytics"],
    skillsToDevelop: ["Performance marketing", "Marketing automation tools", "Brand strategy"],
    trends: ["First-party data matters more as third-party cookies disappear.", "AI-generated content raises the bar for original, expert-led work."],
  },
  {
    id: "journalism",
    name: "Journalism",
    summary: "Find, verify and tell stories that inform the public.",
    roles: { entry: "Reporter", manager: "Section Editor", leadership: "Managing Editor", "c-level": "Editor-in-Chief" },
    skillsRequired: ["Research and fact-checking", "Fast, clear writing", "Interviewing", "News judgement"],
    skillsToDevelop: ["Data journalism", "Audio and video formats", "Audience analytics"],
    trends: ["Subscriptions and newsletters are replacing advertising as the main revenue.", "Specialist, expert coverage is growing faster than general news."],
  },
  {
    id: "events",
    name: "Events",
    summary: "Design and run conferences, launches and experiences that bring people together.",
    roles: { entry: "Events Coordinator", manager: "Events Manager", leadership: "Head of Events", "c-level": "Chief Experience Officer" },
    skillsRequired: ["Organisation and planning", "Supplier management", "Calm under pressure", "Budget tracking"],
    skillsToDevelop: ["Sponsorship sales", "Hybrid and virtual event tools", "Contract negotiation"],
    trends: ["In-person events are back, with higher expectations for content quality.", "Events are judged on measurable leads and engagement, not attendance alone."],
  },
  {
    id: "product",
    name: "Product",
    summary: "Decide what gets built and why, balancing user needs with business goals.",
    roles: { entry: "Associate Product Manager", manager: "Product Manager", leadership: "Director of Product", "c-level": "Chief Product Officer" },
    skillsRequired: ["User research", "Prioritisation", "Working with engineers and designers", "Written specifications"],
    skillsToDevelop: ["Product analytics", "Pricing and business models", "Stakeholder management"],
    trends: ["AI features are now expected in most digital products.", "Product teams are expected to prove impact with data."],
  },
  {
    id: "it",
    name: "IT",
    summary: "Build and run the technology that everyone else in the organisation depends on.",
    roles: { entry: "IT Support Analyst", manager: "IT Manager", leadership: "Head of Infrastructure", "c-level": "Chief Information Officer" },
    skillsRequired: ["Troubleshooting", "Networking and cloud basics", "Security awareness", "Clear documentation"],
    skillsToDevelop: ["Cloud certifications", "Scripting and automation", "Vendor management"],
    trends: ["Cybersecurity skills are in short supply across every sector.", "Companies are moving systems to the cloud and automating support."],
  },
  {
    id: "design",
    name: "Design",
    summary: "Make products, services and brands that are useful, usable and memorable.",
    roles: { entry: "Junior Designer", manager: "Senior Product Designer", leadership: "Design Director", "c-level": "Chief Design Officer" },
    skillsRequired: ["Visual design", "Design tools such as Figma", "User empathy", "Presenting your work"],
    skillsToDevelop: ["Design systems", "Prototyping and interaction design", "Accessibility"],
    trends: ["AI tools speed up production, so design judgement is what sets designers apart.", "Accessibility is becoming a legal requirement in many markets."],
  },
  {
    id: "policy",
    name: "Policy & Public Affairs",
    summary: "Understand how laws are made and represent an organisation's interests to government.",
    roles: { entry: "Policy Assistant", manager: "Public Affairs Manager", leadership: "Head of Government Relations", "c-level": "Chief Public Affairs Officer" },
    skillsRequired: ["Political awareness", "Research and briefing writing", "Networking", "Discretion"],
    skillsToDevelop: ["Regulatory knowledge in a specialist area", "Coalition building", "Media handling"],
    trends: ["Regulation of tech, AI and climate is driving demand for policy experts.", "Companies are building in-house public affairs teams."],
  },
  {
    id: "communications",
    name: "Communications / PR",
    summary: "Manage an organisation's reputation and how it speaks to the media and the public.",
    roles: { entry: "Communications Executive", manager: "PR Manager", leadership: "Head of Communications", "c-level": "Chief Communications Officer" },
    skillsRequired: ["Writing press releases and statements", "Media relations", "Social media", "Judgement under pressure"],
    skillsToDevelop: ["Crisis communications", "Internal communications", "Measuring reputation"],
    trends: ["Executives are expected to communicate directly on social platforms.", "Misinformation makes fast, credible crisis response essential."],
  },
  {
    id: "research",
    name: "Research & Analytics",
    summary: "Turn data and evidence into insights that guide decisions.",
    roles: { entry: "Research Analyst", manager: "Analytics Manager", leadership: "Head of Insights", "c-level": "Chief Data & Analytics Officer" },
    skillsRequired: ["Statistics", "Excel and SQL", "Critical thinking", "Telling a story with data"],
    skillsToDevelop: ["Python or R", "Experiment design", "Data visualisation"],
    trends: ["AI handles more routine analysis, so framing the right question matters more.", "Every department now wants its own analysts."],
  },
  {
    id: "data",
    name: "Resources & Data",
    summary: "Organise, protect and make available the data and information an organisation relies on.",
    roles: { entry: "Data Coordinator", manager: "Data Manager", leadership: "Head of Data Governance", "c-level": "Chief Data Officer" },
    skillsRequired: ["Data quality and accuracy", "Spreadsheet and database basics", "Process thinking", "Privacy awareness"],
    skillsToDevelop: ["Data governance frameworks", "Data engineering basics", "Privacy regulation such as GDPR"],
    trends: ["AI projects depend on clean, well-governed data.", "Data protection rules keep getting stricter."],
  },
  {
    id: "hr",
    name: "HR",
    summary: "Attract, develop and support the people who make an organisation work.",
    roles: { entry: "HR Assistant", manager: "HR Business Partner", leadership: "Head of People", "c-level": "Chief People Officer" },
    skillsRequired: ["Employment law basics", "Empathy and discretion", "Organisation", "Clear communication"],
    skillsToDevelop: ["People analytics", "Learning and development design", "Change management"],
    trends: ["Skills-based hiring is replacing degree requirements.", "Flexible and hybrid work keeps reshaping HR policy."],
  },
  {
    id: "legal",
    name: "Legal",
    summary: "Protect an organisation, manage risk and make sure it follows the law.",
    roles: { entry: "Paralegal or Trainee Lawyer", manager: "Legal Counsel", leadership: "Head of Legal", "c-level": "General Counsel" },
    skillsRequired: ["Legal research", "Precise writing", "Attention to detail", "Confidentiality"],
    skillsToDevelop: ["Commercial awareness", "Contract negotiation", "Legal technology tools"],
    trends: ["AI is automating document review, changing how junior lawyers train.", "In-house legal teams are growing relative to law firms."],
  },
  {
    id: "education",
    name: "Education & Training",
    summary: "Help people learn, whether in schools, universities or inside companies.",
    roles: { entry: "Training Coordinator", manager: "Learning & Development Manager", leadership: "Head of Learning", "c-level": "Chief Learning Officer" },
    skillsRequired: ["Explaining clearly", "Course design", "Presenting", "Patience and empathy"],
    skillsToDevelop: ["Digital learning tools", "Measuring learning impact", "Coaching"],
    trends: ["Companies invest in reskilling staff for AI and automation.", "Short, online courses are replacing long classroom programmes."],
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    summary: "Start and grow your own venture, from idea to a sustainable business.",
    roles: { entry: "Founder or early employee", manager: "Startup Team Lead", leadership: "Co-founder or COO", "c-level": "Founder & CEO" },
    skillsRequired: ["Comfort with uncertainty", "Selling your idea", "Basic finance", "Learning fast"],
    skillsToDevelop: ["Fundraising", "Hiring and leading a team", "Product and customer discovery"],
    trends: ["AI tools let small teams build products that once needed many people.", "Investors are more cautious, so early revenue matters more."],
  },
];

export function findSector(id: string) {
  return sectors.find((sector) => sector.id === id);
}

export function findLevel(id: string | undefined) {
  return levels.find((level) => level.id === id);
}

export function findSkillFocus(id: string | undefined) {
  return skillFocuses.find((focus) => focus.id === id);
}

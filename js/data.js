/* Content for the portfolio. Edit text here; no code changes needed.
   Only facts visible in the Figma files or in the owner's resume/profile are used.
   Anything marked DRAFT must be confirmed by the owner before going public. */

window.SITE = {
  name: "Abubakar Mohammed Danladi",
  short: "Abubakar Mohammed",
  role: "Product Designer (UI/UX)",
  location: "Delta, Nigeria",
  email: "abufocusdesign@gmail.com",
  phone: "+2348061637702",
  phoneShow: "+234 806 163 7702",
  statement:
    "I design interfaces that balance usability, accessibility and visual appeal, for government, education and the products people use every day. Fast to iterate, steady with teams.",
  about: [
    "For the past 4 years I have been designing interfaces that remove the frustrations users meet, even under tight deadlines. I iterate fast, work independently and collaborate well with developers, product managers, branding and support teams.",
    "My work spans EdTech, FoodTech, SaaS, Government, Public Sector, Real Estate and Event Tech. I started as a UI/UX designer at Schoolville, an edtech and digital product consultancy, running user research, wireframes and prototypes, and grew into owning the design work for its products.",
    "Outside the screen I mentor and teach. I have trained 100+ students through live design projects, and I believe human-centred, tech-driven design can change lives, especially across Africa."
  ],
  skills: [
    ["Design tools", "Figma · Miro · Sketch · Adobe XD"],
    ["UX & product", "Wireframing · Prototyping · Interaction design · Design systems · User research · Personas · Journey mapping · Usability testing"],
    ["Workflow", "Agile · Scrum · Developer handoff · Stakeholder collaboration"]
  ],
  education: "B.Sc. Counselling Psychology, Ibrahim Badamasi Babangida University, 2011 to 2015"
};

/* Six featured case studies */
window.PROJECTS = [
  {
    slug: "pension360",
    name: "Pension360",
    year: "2026",
    sector: "Government",
    headline: "One traceable path for every pension file",
    summary: "A role-based platform that moves a retiring officer's pension file from first intake through routing, custody and audit, with a clear workspace for each of twelve roles.",
    cover: "assets/img/pension-intake.png",
    tags: ["Product design", "Design system", "Government"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Web platform for a state government"],
      ["Methods", "Role-based flows, high-fidelity prototyping"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "A pension file passes through many desks, and nobody could see where it was",
      p: ["Retiring officers' files move between planning, records, finance, audit and executive offices. Each hand-off is a place where a file can stall or go missing.",
          "The design goal was a single system where every role sees only what it needs and every step leaves a record."]
    },
    did: {
      h: "I designed the workspaces for twelve roles and the shared design system behind them",
      p: ["I mapped the roles, from pensioner and serving officer to chairman, finance, auditor and administrator, and designed a focused workspace for each.",
          "A shared system of sign-in flows, dialogs, tables and forms keeps all twelve workspaces consistent, so staff who change roles do not have to relearn the product."]
    },
    stats: [["12", "User roles designed"], ["8", "Workspace areas for records staff"], ["1", "Shared design system"]],
    chapters: [
      { h: "Every journey starts with who is signing in", p: ["Staff and pensioners enter through clear sign-in flows with code verification, so access matches the role from the first screen."], img: "assets/img/pension-signin.png", mode: "desk", cap: "Staff sign-in" },
      { h: "Intake checks the nominal roll so officers cannot mistype a record", p: ["When a clerk enters an employee number, name and service details fill in from the nominal roll and are locked. The clerk only adds what is genuinely new: the approval letter and the date received."], img: "assets/img/pension-intake.png", mode: "desk", cap: "New intake" },
      { h: "Routing and custody show who holds a file right now", p: ["A routing queue and a custody view make the location of every file visible, and ready files can be grouped into batches."], img: "assets/img/pension-custody.png", mode: "desk", cap: "Custody and batching" },
      { h: "Batches keep a complete record of what was sent and when", p: ["Each batch has its own page, so anyone can answer the question 'was this file sent, and with what?' without phoning around."], img: "assets/img/pension-batch.png", mode: "desk", cap: "Batch details" },
      { h: "An audit trail and identity reviews build trust", p: ["Every action is logged, and identity reviews give officers a clear queue to confirm each pensioner."], img: "assets/img/pension-identity.png", mode: "desk", cap: "Identity reviews", img2: "assets/img/pension-audit.png", cap2: "Audit access on the dashboard" }
    ],
    why: "Pensions are the last thing a person works for. When the system is clear, retirees wait less and worry less. That is the kind of design I want to do."
  },
  {
    slug: "score360",
    name: "SCORE360",
    year: "2026",
    sector: "EdTech",
    headline: "A practice arena that makes exam prep feel like progress",
    summary: "A mobile app and web platform for exam practice, with timed simulations, topic drills, an admin dashboard and billing.",
    cover: "assets/img/score-exam.png",
    coverFit: "contain",
    tags: ["Mobile app", "Web dashboard", "EdTech"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Mobile app and web admin"],
      ["Methods", "Onboarding flows, gamified practice design"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "Students prepare for big exams alone, and with little feedback",
      p: ["Exam candidates need to practise under real conditions and also learn topic by topic. Most tools do one or the other.",
          "The design needed to serve two moods: a serious timed simulation and a lighter, rewarding drill."]
    },
    did: {
      h: "I designed the learner app, the admin dashboard and the money screens",
      p: ["On mobile I designed onboarding, sign-up and verification, the Practice Arena, progress and profile.",
          "On the web I designed the admin side: question bank, CBT configuration, exam management, subscriptions and billing, with invoices and receipts in both web and mobile versions."]
    },
    stats: [["2", "Study modes: Exam and Practice"], ["4", "Exam bodies supported (JAMB, NECO, WAEC, P-UTME)"], ["2", "Surfaces: mobile app and web admin"]],
    chapters: [
      { h: "Onboarding gets students into practice in the fewest steps", p: ["A short onboarding, sign-up and verification flow, with email and phone options and clear recovery paths, gets a student to their first question quickly."], img: "assets/img/score-onboarding.png", mode: "phone", cap: "Onboarding" },
      { h: "The Practice Arena offers two modes with two personalities", p: ["Exam Mode is a full timed simulation with navigation and flagging. Practice Mode is gamified, with instant feedback, streaks and coins. Colour separates them at a glance: blue for serious, amber for playful."], img: "assets/img/score-exam.png", mode: "phone", cap: "Practice Arena" },
      { h: "A profile that shows progress keeps students coming back", p: ["The profile brings together a student's details and progress in one calm screen."], img: "assets/img/score-profile.png", mode: "phone", cap: "Profile" },
      { h: "Billing is designed for both web and mobile", p: ["Invoices and receipts follow the same structure on a wide dashboard and a narrow phone, so a parent sees the same thing wherever they look."], img: "assets/img/score-web-invoices.png", mode: "desk", cap: "Invoices and receipts, web", img2: "assets/img/score-mobile-invoices.png", cap2: "Mobile version", mode2: "phone" }
    ],
    why: "Many students here cannot afford private tutors. A well-designed practice tool gives them a fairer shot."
  },
  {
    slug: "learn360",
    name: "Learn360",
    year: "2025",
    sector: "EdTech",
    headline: "A learning platform for every kind of school, one system",
    summary: "A school platform and its marketing site: curriculum, digital classroom, assessment, AI tutor, analytics and parent engagement, for nursery schools up to universities and government.",
    cover: "assets/img/learn-dashboard.png",
    tags: ["Platform", "Marketing site", "AI features"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "School platform and website"],
      ["Methods", "Information architecture, component library"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "A nursery, a polytechnic and a state government all need to learn, but not the same way",
      p: ["Schools of different sizes have different needs, yet they share one product. The challenge was to present a big platform clearly to each audience.",
          "The website had to explain the platform simply, and the product had to feel familiar to teachers, learners and parents."]
    },
    did: {
      h: "I designed the product portals and the site that explains them",
      p: ["I designed the Learner Portal and dashboards, then the marketing site with a page for each product area and each type of school.",
          "A shared colour system and component set keep the site, portals and related products looking like one family."]
    },
    stats: [["8", "Product areas, from curriculum to AI tutor"], ["7", "Audience pages, nursery schools to government"], ["3", "Related products in one family"]],
    chapters: [
      { h: "The home page tells one clear story first", p: ["The home page leads with what the platform does and who it is for, then lets visitors go deeper by product area."], img: "assets/img/learn-home.png", mode: "tall", cap: "Home page (scroll inside the frame)" },
      { h: "Solutions pages speak each school's language", p: ["A smart-schools page and pages for each type of institution describe the platform in terms those schools recognise."], img: "assets/img/learn-schools.png", mode: "tall", cap: "Smart schools page" },
      { h: "Dashboards turn data into the next action", p: ["The learner, school and attendance dashboards share a left navigation and card pattern, so moving between them feels natural."], img: "assets/img/learn-dashboard.png", mode: "tall", cap: "Learner, school and attendance dashboards" }
    ],
    why: "Good education tools should work in a small school in Asaba as well as a big campus. Clarity is what makes that possible."
  },
  {
    slug: "attend360",
    name: "Attend360",
    year: "2026",
    sector: "SaaS",
    headline: "A live picture of who is at work, and where",
    summary: "A corporate attendance product that gives executives and HR a live view of presence, lateness, absence, leave, overtime and sites.",
    cover: "assets/img/attend-org.png",
    tags: ["SaaS", "Dashboard", "Workforce"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Corporate web dashboard"],
      ["Methods", "Dashboard design, data visualisation"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "Managers need to know the workforce position today, not at month end",
      p: ["Attendance data is only useful when someone can read it at a glance and act on it.",
          "The product had to serve an executive who wants a summary and an HR officer who needs the detail."]
    },
    did: {
      h: "I designed the dashboards from the executive overview down to individual sites",
      p: ["I designed the executive dashboard, attendance monitoring, workforce administration, leave, overtime, reports and site management.",
          "The updated corporate version simplified the layouts and made the key numbers easier to scan."]
    },
    stats: [["7", "Dashboard areas designed"], ["2", "Versions: original and updated corporate"], ["1", "Navigation shared across every area"]],
    chapters: [
      { h: "The executive dashboard answers four questions at a glance", p: ["Total employees, present today, late arrivals and absent today sit at the top, followed by attendance and punctuality compliance."], img: "assets/img/attend-org.png", mode: "desk", cap: "Executive dashboard (sample data)" },
      { h: "Attendance monitoring goes from summary to detail", p: ["Managers can move from the company view to daily attendance for a team or an individual."], img: "assets/img/attend-attendance.png", mode: "desk", cap: "Attendance dashboard" },
      { h: "Workforce administration keeps records in one place", p: ["Employee and department management share one consistent table and filter pattern."], img: "assets/img/attend-workforce.png", mode: "desk", cap: "Workforce administration" },
      { h: "Reports and site management complete the picture", p: ["Reports can be pulled for any period, and site management organises people by location."], img: "assets/img/attend-reports.png", mode: "desk", cap: "Reports", img2: "assets/img/attend-sites.png", cap2: "Site management" }
    ],
    why: "Fair attendance records protect workers as much as employers. Clear data makes for fairer workplaces."
  },
  {
    slug: "dessaa-csamp",
    name: "DESSAA and CSAMP",
    year: "2025",
    sector: "Government",
    headline: "Making an outdoor advertising permit as simple as five steps",
    summary: "The official website for Delta State's signage and advertisement agency, and the CSAMP portal where businesses apply for and renew permits.",
    cover: "assets/img/dessaa-permits.png",
    tags: ["Government", "Website", "Portal"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Agency website and permit portal"],
      ["Methods", "Content structure, service design"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "A permit is simple in law and confusing in practice",
      p: ["Businesses and advertisers must get permits for signs and billboards. The rules, categories and fees were hard to find and understand.",
          "The website needed to explain the rules clearly and send people to the right permit."]
    },
    did: {
      h: "I designed the agency website and the journeys that lead into the permit portal",
      p: ["I designed 13 pages: landing, about, mandate, laws and guidelines, leadership, services, permit categories, gallery, news, events, FAQs, contact and a page to report illegal signage.",
          "Every page leads back to the same action: start or renew a permit."]
    },
    stats: [["13", "Pages designed"], ["4", "Permit categories explained"], ["5", "Steps from registration to issuance"]],
    chapters: [
      { h: "The landing page puts the main job first", p: ["A visitor sees who the agency is and can go straight to the portal login."], img: "assets/img/dessaa-landing.png", mode: "tall", cap: "Landing page (scroll inside the frame)" },
      { h: "Permit categories turn legal terms into plain choices", p: ["First-party signage, third-party advertising, mobile branding and temporary ads each get a card with what it covers."], img: "assets/img/dessaa-permits.png", mode: "tall", cap: "Permit categories and the 5-step process" },
      { h: "Five steps show the whole process before anyone starts", p: ["Registration, submission, inspection, assessment and issuance are shown as a simple line, so applicants know what is coming. Renewal alerts and express payment answer the next question: what about next year?"], img: "assets/img/dessaa-services.png", mode: "tall", cap: "Services" },
      { h: "Reporting illegal signage is easy for citizens", p: ["A dedicated page lets any resident report a problem, which supports the agency's enforcement work."], img: "assets/img/dessaa-report.png", mode: "tall", cap: "Report illegal signage" }
    ],
    why: "Government services should respect people's time. A clear permit process is a small but real example of that."
  },
  {
    slug: "delta-tech-week",
    name: "Delta Tech Week",
    year: "2025",
    sector: "Event tech",
    headline: "A festival site that makes a first-ever event feel established",
    summary: "The website and brand for Delta Tech Week 2025, the inaugural flagship technology festival organised by the Delta State Government, with registration and sponsor journeys.",
    cover: "assets/img/dtw-hero.png",
    tags: ["Event", "Brand", "Website"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Event website and registration"],
      ["Methods", "Landing page design, responsive design"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "A first-time event has to earn trust before it has a track record",
      p: ["Delta Tech Week 2025 was the inaugural festival. Attendees, sponsors and partners all needed to understand it and trust it quickly.",
          "The site had to work for three audiences at once: people who attend, sponsors and officials."]
    },
    did: {
      h: "I designed the landing page, registration flow and mobile experience",
      p: ["I designed the landing page through several rounds into a final version, a registration page and variations of the hero for different audiences.",
          "The brand system is documented in the file, so colours, shapes and type stay consistent."]
    },
    stats: [["6", "Days, 1 to 6 December 2025"], ["4", "Mobile hero explorations"], ["2", "Primary calls to action: attend and sponsor"]],
    chapters: [
      { h: "The hero sells the date and gives two clear actions", p: ["A countdown, the dates and two buttons, Register to Attend and Become a Sponsor, tell visitors what to do within seconds. The ribbon shape from the brand carries energy across the page."], img: "assets/img/dtw-hero.png", mode: "desk", cap: "Hero" },
      { h: "The full landing page follows the visitor's questions", p: ["About, timeline, tickets, sponsors, partners and merchandise follow the order people ask about them."], img: "assets/img/dtw-landing.png", mode: "tall", cap: "Landing page (scroll inside the frame)" },
      { h: "Registration is short so more people finish it", p: ["The registration page keeps the form focused on the essentials."], img: "assets/img/dtw-register.png", mode: "tall", cap: "Registration" },
      { h: "A brand system keeps everything consistent on desktop and phone", p: ["Colours, type and the ribbon motif are documented, then applied to mobile hero options."], img: "assets/img/dtw-brand.png", mode: "tall", cap: "Brand identity", img2: "assets/img/dtw-mobile.png", cap2: "Mobile hero", mode2: "phone" }
    ],
    why: "Events like this show young people in Delta State that technology is for them. I am proud to have helped it look as ambitious as it is."
  }
];

/* Earlier work: name, one line, year, url (null = no live site yet; fill in and it becomes a link) */
window.EARLIER = [
  { name: "Smart Signage Limited", line: "Official company website.", year: "2025", url: null },
  { name: "Delta Tech Experience (DTX 2025)", line: "Event design for the technology experience.", year: "2025", url: null },
  { name: "TechTaste Limited", line: "Health-focused food brand website with ordering, delivery and reservations.", year: "2025", url: null },
  { name: "Schoolville Platform Revamp", line: "Website and dashboards redesigned for clearer navigation.", year: "2025", url: null },
  { name: "ICT-YEP M.O.R.E", line: "Application portal, admin dashboard and learning module for a state youth programme.", year: "2024", url: null },
  { name: "Oghara Polytechnic", line: "Institution website and student portal redesign.", year: "2024", url: null },
  { name: "MIC Property Management", line: "Property listings and rentals website.", year: "2024", url: null },
  { name: "H.E.R.C.A.A.M Africa", line: "Exhibition and networking platform for 7 industry groups.", year: "2023", url: null },
  { name: "Electra Motors", line: "Car repair and CNG conversion service site.", year: "2023", url: null },
  { name: "Foodville", line: "Food and grocery app with a Safe Box delivery feature.", year: "2023", url: null }
];

/* Answers for "Talk to my clone" (version 1: no AI, no keys). First matching topic wins. */
window.CLONE = {
  intro: "Hi, I'm the digital version of Abubakar. Ask me about my work, my experience, or how to reach me.",
  fallback: "I'm a simple assistant, so I may not have that. Try asking about my work, experience, skills, mentoring, or contact details.",
  topics: [
    { k: ["contact", "email", "phone", "reach", "hire", "call", "whatsapp"], a: "You can email me at abufocusdesign@gmail.com or call 0 8 0 6 1 6 3 7 7 0 2. I'm open to remote, hybrid or on-site roles." },
    { k: ["who are", "about you", "yourself", "introduce"], a: "I'm Abubakar Mohammed Danladi, a product designer focused on UI and UX, based in Delta, Nigeria. I have four years of experience designing for government, education and SaaS." },
    { k: ["your work", "projects", "case stud", "portfolio", "show me"], a: "My featured work is Pension360, SCORE360, Learn360, Attend360, the DESSAA permit platform, and Delta Tech Week. Open any card in the Work section to read the case study." },
    { k: ["pension"], a: "Pension360 is a government platform that tracks a pension file from intake to audit, with a workspace for each of twelve roles." },
    { k: ["score"], a: "SCORE360 is an exam practice app with a timed exam mode and a gamified practice mode, plus a web admin dashboard." },
    { k: ["learn"], a: "Learn360 is a learning platform for schools of every size, with curriculum, digital classroom, assessment, an AI tutor and analytics." },
    { k: ["attend"], a: "Attend360 is a corporate attendance product that shows presence, lateness, absence, leave and overtime at a glance." },
    { k: ["dessaa", "csamp", "permit", "signage"], a: "For Delta State's signage agency I designed the website and the journeys into the CSAMP permit portal, including a five step permit process." },
    { k: ["tech week", "dtw", "festival", "event"], a: "Delta Tech Week 2025 was the inaugural technology festival. I designed its landing page, registration flow and mobile experience." },
    { k: ["experience", "years", "career", "background"], a: "I have designed interfaces for four years, across edtech, foodtech, SaaS, government, real estate and event tech. I started at Schoolville and grew into owning the design work." },
    { k: ["skill", "tool", "figma", "stack"], a: "I work in Figma, Miro, Sketch and Adobe XD. My skills are wireframing, prototyping, design systems, user research and usability testing." },
    { k: ["mentor", "teach", "student", "train"], a: "I teach and mentor. I have trained over a hundred students through live design projects." },
    { k: ["location", "where", "live", "based", "nigeria"], a: "I'm based in Delta, Nigeria, and open to remote work." },
    { k: ["education", "degree", "school", "university"], a: "I have a bachelor's degree in Counselling Psychology, which shapes how I think about users." }
  ]
};

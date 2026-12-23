/* Content for the portfolio. Edit text here; no code changes needed.
   After editing, either push to GitHub (it rebuilds and publishes the site for you), or preview first on your computer:
   node tools/build.mjs   (text edits need only Node; new or replaced pictures also need Python with Pillow).
   Screenshots: put the PNG or JPG in assets/img and name it here; the build makes the smaller WebP versions.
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
    "My ability to iterate fast and work independently took the number of projects I delivered to 31 within a year, and saved my organisation the cost of hiring more designers.",
    "Outside the screen I mentor and teach. I have mentored over 200 designers and trained students through live design projects, and I believe human-centred, tech-driven design can change lives, especially across Africa."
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
    summary: "An external-facing platform for the Delta State Bureau of State Pensions that gives pensioners, serving officers and staff their own dashboard, so everyone can see where a pension file stands without writing letters or travelling to the office.",
    cover: "assets/img/pension-intake.png",
    tags: ["Product design", "Design system", "Government"],
    facts: [
      ["Role", "Lead UI/UX Designer, with one junior designer"],
      ["Client", "Delta State Bureau of State Pensions"],
      ["Methods", "Role-based flows, high-fidelity prototyping"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "The Bureau's system served only its own staff, so pensioners had to write or travel just to ask where their file was",
      p: ["A pension file passes through many desks, from planning and records to the Secretary and Chairman, finance, audit and public relations. The Bureau's existing software supported its staff well, but pensioners and serving officers had no access to it. A pensioner could not tell whether the file was awaiting approval, under vetting or ready for payment, and often heard nothing until the last step.",
          "That meant long, costly journeys for elderly pensioners, many of whom no longer live in Delta State, and repeat visits for a simple status check. Serving officers had no view of their pension position, so problems such as missing remittances or wrong PFA details surfaced late. Pensioners even had to visit the office every month just to prove they were still alive and eligible."]
    },
    did: {
      h: "I led the design of the platform and built most of the system, with one junior designer",
      p: ["As lead designer I mapped the twelve roles, from pensioner and serving officer to secretary, chairman, finance, auditor and administrator, and designed a focused dashboard for each, so that everyone sees their own file, issues and messages in one place. I worked with one junior UI/UX designer and built most of the screens and the shared system myself.",
          "Shared sign-in flows, dialogs, tables and forms keep all twelve workspaces consistent, so staff who change roles do not have to relearn the product."]
    },
    stats: [["12", "User roles designed"], ["13", "Stages of the pension journey made visible"], ["3", "Ways to verify without a monthly visit"]],
    chapters: [
      { h: "Every journey starts with who is signing in", p: ["Staff and pensioners enter through clear sign-in flows with code verification, so access matches the role from the first screen."], img: "assets/img/pension-signin.png", mode: "desk", cap: "Staff sign-in" },
      { h: "Intake checks the nominal roll so officers cannot mistype a record", p: ["When a clerk enters an employee number, name and service details fill in from the nominal roll and are locked. The clerk only adds what is genuinely new: the approval letter and the date received."], img: "assets/img/pension-intake.png", mode: "desk", cap: "New intake" },
      { h: "Routing and custody show who holds a file right now", p: ["A routing queue and a custody view make the location of every file visible, and ready files can be grouped into batches."], img: "assets/img/pension-custody.png", mode: "desk", cap: "Custody and batching" },
      { h: "Batches keep a complete record of what was sent and when", p: ["Each batch has its own page, so anyone can answer the question 'was this file sent, and with what?' without phoning around."], img: "assets/img/pension-batch.png", mode: "desk", cap: "Batch details" },
      { h: "Monthly verification no longer needs a monthly trip", p: ["Pensioners can confirm they are alive and eligible from their dashboard through live face verification, or a scheduled video call with an administrator. A physical visit is needed only after repeated missed verifications. Unsuccessful or suspicious attempts are flagged into a review queue for staff, and an audit trail records who did what and when."], img: "assets/img/pension-identity.png", mode: "desk", cap: "Identity reviews", img2: "assets/img/pension-audit.png", cap2: "Audit access on the dashboard" }
    ],
    why: "Pensions are what a person works a whole career for. No retiree should have to travel to an office to learn that their file has a problem. When the system tells them first, they wait less and worry less."
  },
  {
    slug: "score360",
    name: "SCORE360",
    year: "2026",
    sector: "EdTech",
    headline: "A practice arena that makes exam prep feel like progress",
    summary: "A mobile app and web platform for exam practice, with timed simulations, topic drills, a progress view, an admin dashboard and billing.",
    cover: "assets/img/score-exam.png",
    coverFit: "contain",
    tags: ["Mobile app", "Web dashboard", "EdTech"],
    facts: [
      ["Role", "Lead UI/UX Designer, with one junior designer"],
      ["Product", "Mobile app and web admin"],
      ["Methods", "Onboarding flows, gamified practice design"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "Students prepare for big exams alone, and parents cannot see how their child is doing",
      p: ["Exam candidates need to practise under real conditions and also learn topic by topic. Most tools do one or the other, and show little of how a student is progressing.",
          "Parents are often left guessing. They want to see how their child is getting on without waiting for the exam result."]
    },
    did: {
      h: "I led the design of the learner app, the admin dashboard and the billing screens, with one junior designer",
      p: ["On mobile I designed onboarding, sign-up and verification, the Practice Arena, progress and profile. Because it all lives on the student's phone, progress is always one tap away, so a parent can check the phone and see what the student has been practising.",
          "On the web I designed the admin side: question bank, CBT configuration, exam management, subscriptions and billing, with invoices and receipts in both web and mobile versions."]
    },
    stats: [["2", "Study modes: Exam and Practice"], ["4", "Exam bodies supported (JAMB, NECO, WAEC, UTME)"], ["2", "Surfaces: mobile app and web admin"]],
    chapters: [
      { h: "Onboarding gets students into practice in the fewest steps", p: ["A short onboarding, sign-up and verification flow, with email and phone options and clear recovery paths, gets a student to their first question quickly."], img: "assets/img/score-onboarding.png", mode: "phone", cap: "Onboarding" },
      { h: "The Practice Arena offers two modes with two personalities", p: ["Exam Mode is a full timed simulation with navigation and flagging. Practice Mode is gamified, with instant feedback, streaks and coins. Colour separates them at a glance: blue for serious, amber for playful."], img: "assets/img/score-exam.png", mode: "phone", cap: "Practice Arena" },
      { h: "A profile that shows progress keeps students coming back", p: ["The profile brings together a student's details and progress in one calm screen."], img: "assets/img/score-profile.png", mode: "phone", cap: "Profile" },
      { h: "Billing is designed for both web and mobile", p: ["Invoices and receipts follow the same structure on a wide dashboard and a narrow phone, so a parent sees the same thing wherever they look."], img: "assets/img/score-web-invoices.png", mode: "desk", cap: "Invoices and receipts, web", img2: "assets/img/score-mobile-invoices.png", cap2: "Mobile version", mode2: "phone" }
    ],
    why: "Many students here cannot afford private tutors, and many parents do not know how to help. A practice tool that makes progress easy to see gives them a fairer shot."
  },
  {
    slug: "learn360",
    name: "Learn360",
    year: "2025",
    sector: "EdTech",
    headline: "One smart education platform for a whole state's schools",
    summary: "Learn360 is the platform behind DeltaLearn, Delta State's smart education ecosystem: attendance, digital classroom, assessment and live analytics for schools, officials and parents, plus the website that explains it.",
    cover: "assets/img/learn-dashboard.png",
    tags: ["Platform", "Marketing site", "AI features"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "School platform, dashboards and website"],
      ["Methods", "Information architecture, component library"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "Attendance, lessons, assessment and reporting lived in separate places, so nobody had the whole picture",
      p: ["A state education system has head teachers, teachers, pupils, parents and officials, all needing different views of the same schools. Without one connected system, attendance, lesson delivery and results are hard to track and report.",
          "The platform and its website needed to make that whole system understandable at a glance, and trustworthy enough for a government to put its name on."]
    },
    did: {
      h: "I designed the whole product: the learner portal, the dashboards and the landing website",
      p: ["I designed the Learner Portal and the dashboards, and the Learn360 website that introduces the platform, with a page for each product area and each type of school. That includes the home page, with its three pillars of attendance, classroom and assessment, and an AI education assistant concept for students, teachers and parents.",
          "A shared colour system and component set keep the website, the portals and the related products, Score360 and Attend360, looking like one family even though each does a different job."]
    },
    stats: [["8", "Product areas, from curriculum to AI tutor"], ["7", "Audience pages, nursery schools to government"], ["3", "Related products in one family"]],
    chapters: [
      { h: "The home page tells one clear story first", p: ["The home page opens with a single promise: Transforming Education. Empowering Every Learner. Building the Future. It then explains the platform through four ideas, smart learning, attendance, assessment and analytics, and three pillars that visitors can open for detail."], img: "assets/img/learn-home.png", mode: "tall", cap: "Home page (scroll inside the frame)" },
      { h: "Solutions pages speak each school's language", p: ["A smart-schools page and pages for each type of institution describe the platform in terms those schools recognise."], img: "assets/img/learn-schools.png", mode: "tall", cap: "Smart schools page" },
      { h: "Dashboards turn data into the next action", p: ["The learner, school and attendance dashboards share a left navigation and card pattern, so moving between them feels natural."], img: "assets/img/learn-dashboard.png", mode: "tall", cap: "Learner, school and attendance dashboards" }
    ],
    why: "Education tools should work for a small school in Delta State as well as a big campus, and for the parent as well as the minister. Clarity is what makes that possible."
  },
  {
    slug: "attend360",
    liveOffline: "https://attend360.deltalearn.ng/",
    name: "Attend360",
    year: "2026",
    sector: "SaaS",
    headline: "A live picture of who is at work, and where",
    summary: "A corporate attendance product that gives executives and HR a live view of presence, lateness, absence, leave, overtime and sites.",
    cover: "assets/img/attend-org.png",
    tags: ["SaaS", "Dashboard", "Workforce"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Client", "Delta State SUBEB (ongoing)"],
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
    liveOffline: "https://csamp.dessaa.dl.gov.ng/",
    name: "DESSAA and CSAMP",
    year: "2025",
    sector: "Government",
    headline: "Putting every sign and billboard in Delta State on one official record",
    summary: "The official website for Delta State's signage and advertisement agency, and the CSAMP portal where businesses register, pay, apply for and renew permits.",
    cover: "assets/img/dessaa-permits.png",
    tags: ["Government", "Website", "Portal"],
    facts: [
      ["Role", "UI/UX Designer"],
      ["Product", "Agency website and permit portal"],
      ["Methods", "Content structure, service design"],
      ["Tools", "Figma"]
    ],
    problem: {
      h: "The government had no proper record of the signs and billboards in the state",
      p: ["There was no proper central record for the government to see: how many signs there are, where they stand, and who owns them. Owners' details were scattered, which made payment, enforcement and renewal hard to manage.",
          "The government wanted a system where billboard owners pay into the state's central account and every sign and its owner is recorded in one place, easy to find and easy to renew."]
    },
    did: {
      h: "I designed the agency website, the CSAMP permit portal screens, and the rules, categories and fees that explain them",
      p: ["I designed the CSAMP portal screens, including the field operations tool that officers use to record every sign on the ground and the admin screens that review those records, and the website that explains the rules, the permit categories and the fees in plain language.",
          "The website has 13 pages: landing, about, mandate, laws and guidelines, leadership, services, permit categories, gallery, news, events, FAQs, contact and a page to report illegal signage. Every page leads back to one action: start or renew a permit."]
    },
    stats: [["13", "Website pages designed"], ["3", "Portal areas: field tool, enumerator admin, permit steps"], ["5", "Steps from registration to issuance"]],
    chapters: [
      { h: "The landing page puts the main job first", p: ["A visitor sees who the agency is and can go straight to the portal login."], img: "assets/img/dessaa-landing.png", mode: "tall", cap: "Landing page (scroll inside the frame)" },
      { h: "Permit categories turn legal terms into plain choices", p: ["First-party signage, third-party advertising, mobile branding and temporary ads each get a card with what it covers."], img: "assets/img/dessaa-permits.png", mode: "tall", cap: "Permit categories and the 5-step process" },
      { h: "Five steps show the whole process before anyone starts", p: ["Registration, submission, inspection, assessment and issuance are shown as a simple line, so applicants know what is coming. Renewal alerts and express payment answer the next question: what about next year?"], img: "assets/img/dessaa-services.png", mode: "tall", cap: "Services" },
      { h: "Reporting illegal signage is easy for citizens", p: ["A dedicated page lets any resident report a problem, which supports the agency's enforcement work."], img: "assets/img/dessaa-report.png", mode: "tall", cap: "Report illegal signage" },
      { h: "Field officers record every sign on the ground, even on a weak connection", p: ["The field operations tool gives each officer a day plan: tasks with priority and distance, a quick New Capture button, and counts of what they have captured, tagged and verified. Records can be saved and synced later, so work is not lost when the signal drops."], img: "assets/img/csamp-field-ops.png", mode: "desk", cap: "Field operations dashboard (sample data)" },
      { h: "Capturing a sign takes three short steps", p: ["The officer picks a zone, and the GPS location is captured automatically. They record the type of sign, its size, height, lighting, permit status and condition, and the owner's details if known. Each step is short enough to complete standing next to the billboard, on a phone or a tablet."], img: "assets/img/csamp-field-2.png", mode: "desk", cap: "New capture, step 1 (location)", img2: "assets/img/csamp-mobile.png", cap2: "New capture on a phone", mode2: "phone" },
      { h: "An enumerator admin keeps the record complete", p: ["Every captured sign becomes a record with its own ID. Incomplete records, for example a missing owner email or size, are flagged for follow-up, and practitioner accounts are created from the same place. This is how the state ends up with one reliable list of every sign and its owner."], img: "assets/img/csamp-admin.png", mode: "desk", cap: "Enumeration overview (sample data)" }
    ],
    why: "Public money and public space should be managed openly. A clear record of every sign, and an easy way to pay and renew, helps both the government and the people who do business honestly."
  },
  {
    slug: "delta-tech-week",
    liveOffline: "https://deltatechweek.com/",
    name: "Delta Tech Week",
    year: "2025",
    sector: "Event tech",
    headline: "A festival site that makes a first-ever event feel established",
    summary: "The website and registration for Delta Tech Week 2025, the inaugural flagship technology festival organised by the Delta State Government, with attendee and sponsor journeys.",
    cover: "assets/img/dtw-hero.png",
    tags: ["Event", "Website", "Registration"],
    facts: [
      ["Role", "UI/UX Designer for the website and registration"],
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
      p: ["I designed the whole website: the landing page, taken through several rounds into the version that went live, the registration process, and hero variations for different audiences, including the one the event used.",
          "The brand identity, including the logo and the ribbon, was created by the event's brand designer. My job was to turn it into a website that works on desktop and phone."]
    },
    stats: [["6", "Days, 1 to 6 December 2025"], ["4", "Mobile hero explorations"], ["2", "Primary calls to action: attend and sponsor"]],
    chapters: [
      { h: "The hero sells the date and gives two clear actions", p: ["A countdown, the dates and two buttons, Register to Attend and Become a Sponsor, tell visitors what to do within seconds. The brand's ribbon shape carries energy across the page."], img: "assets/img/dtw-hero.png", mode: "desk", cap: "Hero" },
      { h: "The full landing page follows the visitor's questions", p: ["About, timeline, tickets, sponsors, partners and merchandise follow the order people ask about them."], img: "assets/img/dtw-landing.png", mode: "tall", cap: "Landing page (scroll inside the frame)" },
      { h: "Registration is short so more people finish it", p: ["The registration page keeps the form focused on the essentials."], img: "assets/img/dtw-register.png", mode: "tall", cap: "Registration" },
      { h: "The brand identity carries from desktop to phone", p: ["Working from the brand designer's identity, I applied the colours, type and ribbon motif to the website and to the mobile hero options."], img: "assets/img/dtw-brand.png", mode: "tall", cap: "Brand identity by the event's brand designer", img2: "assets/img/dtw-mobile.png", cap2: "Mobile hero", mode2: "phone" }
    ],
    why: "Events like this show young people in Delta State that technology is for them. I am proud to have helped it look as ambitious as it is."
  }
];

/* Earlier work: name, one line, year, url (null = no live site yet; fill in and it becomes a link) */
window.EARLIER = [
  { name: "League of Likeminds", line: "Website for an international professionals' club in Asaba: about, projects, events calendar, news, member login and registration.", year: "2025", url: null },
  { name: "Schoolville Career Switch Program", line: "Website for a career-change training programme with 12 tracks, admissions, and an application and payment flow.", year: "", url: null },
  { name: "Schoolville BootCamp", line: "Website for an accelerated tech training programme: programmes, curriculum, application and payment flow.", year: "2026", url: null },
  { name: "Schoolville TechFest", line: "Event website for the annual innovation and technology festival, with registration and sponsor pages.", year: "2026", url: null },
  { name: "Schoolville TechTalk", line: "Website for a monthly technology dialogue: registration, speakers, past editions, speaker and sponsor sign-up.", year: "2026", url: null },
  { name: "Schoolville Podcast", line: "Podcast website with episodes, topics, featured guests and a guest application.", year: "2026", url: null },
  { name: "Smart Signage Limited", line: "Official company website.", year: "2025", url: null },
  { name: "Delta Tech Experience (DTX 2025)", line: "Event design for the technology experience.", year: "2025", url: null },
  { name: "TechTaste Limited", line: "Health-focused food brand website with ordering, delivery and reservations.", year: "2025", url: null },
  { name: "Schoolville Platform Revamp", line: "Website and dashboards redesigned for clearer navigation.", year: "2025", url: null },
  { name: "ICT-YEP M.O.R.E", line: "Application portal, admin dashboard and learning module for a state youth programme, designed in one week.", year: "2024", url: null },
  { name: "Oghara Polytechnic", line: "Institution website and student portal redesign.", year: "2024", url: null },
  { name: "MIC Property Management", line: "Property listings and rentals website.", year: "2024", url: null },
  { name: "H.E.R.C.A.A.M Africa", line: "Exhibition and networking platform for 7 industry groups.", year: "2023", url: null },
  { name: "Electra Motors", line: "Car repair and CNG conversion service site.", year: "2023", url: null },
  { name: "Foodville", line: "Food and grocery app with a Safe Box delivery feature.", year: "2023", url: null }
];

/* "Talk to my clone" content (version 1: no AI service, no keys).
   Each topic: k = words that trigger it; steps = what it says + the pop-up card shown with it;
   go = section to scroll to; hl = project card to highlight. First matching topic wins. */
window.CLONE = {
  intro: [
    { say: "Hi, I'm the digital version of Abubakar. Type a question, or tap the microphone and talk to me.",
      card: { type: "text", kicker: "Try asking", title: "Tell me about Abubakar", body: "Or: show me your work. Or: how can I contact you?" } }
  ],
  fallback: {
    steps: [{ say: "I'm a simple assistant, so I may not know that one. Try: tell me about Abubakar, show me your work, or how can I contact you.",
      card: { type: "text", kicker: "I can help with", title: "About, work, skills, contact", body: "Ask about any project by name, for example Pension360 or Attend360." } }]
  },
  topics: [
    { k: ["available", "availability", "freelance", "full time", "full-time", "looking for", "open to", "hire you", "contract"], go: "#contact",
      steps: [{ say: "Yes, I'm open to work. I'm looking for full-time remote roles, and I also take contract and freelance projects. If you have a product that needs clarity, speed and real results, let's talk.",
        card: { type: "text", kicker: "Availability", title: "Open to work", body: "Full-time remote, contract and freelance.", buttons: [{ label: "Email me", href: "mailto:abufocusdesign@gmail.com" }, { label: "Call", href: "tel:+2348061637702", ghost: true }] } }] },
    { k: ["resume", "cv", "curriculum"], go: "#contact",
      steps: [{ say: "Yes, you can download my resume. I put the button in the contact section, and in this card.",
        card: { type: "text", kicker: "Resume", title: "Download my resume", body: "A 4 page PDF with my experience, skills and education.", buttons: [{ label: "Download resume", href: "assets/Abubakar_Mohammed_Danladi_Resume.pdf" }] } }] },
    { k: ["process", "how do you work", "how you work", "workflow", "approach", "methodology", "your design", "design process"], go: "#about",
      steps: [{ say: "I start with the user. I talk to people and study the problem, then map the journey and sketch quickly. I build wireframes and clickable prototypes in Figma, test them with real users, and improve them before handing them to developers. I stay in touch with the developers while they build, so the finished product matches the design.",
        card: { type: "text", kicker: "My process", title: "From problem to handoff", body: "Research · Define · Ideate · Prototype · Test · Handoff. Fast iterations, and close work with developers and stakeholders." } }] },
    { k: ["best project", "best work", "favourite", "favorite", "proudest", "strongest", "most proud", "biggest project", "best case"], go: "#work", hl: "pension360",
      steps: [{ say: "If I had to pick one, it is Pension360, for the Delta State Bureau of State Pensions. It has twelve user roles, a shared design system and a monthly verification flow, so pensioners no longer travel just to learn where their file stands. I led the design.", card: { type: "project", slug: "pension360" } }] },
    { k: ["pension"], go: "#work", hl: "pension360",
      steps: [{ say: "Pension360 is a platform for the Delta State Bureau of State Pensions. It gives pensioners, serving officers and staff their own dashboards, so nobody has to travel just to ask where a file is. I led the design, with one junior designer.", card: { type: "project", slug: "pension360" } }] },
    { k: ["score"], go: "#work", hl: "score360",
      steps: [{ say: "SCORE360 is an exam practice platform. The mobile app has a timed exam mode and a gamified practice mode, with a progress view that parents can check on the student's phone. There is also a web admin dashboard and billing.", card: { type: "project", slug: "score360" } }] },
    { k: ["learn360", "learn 360", "learn three", "deltalearn"], go: "#work", hl: "learn360",
      steps: [{ say: "Learn360 is the platform behind DeltaLearn, Delta State's smart education system, with attendance, digital classroom, assessment and analytics. I designed the portals, the dashboards and the website.", card: { type: "project", slug: "learn360" } }] },
    { k: ["attend"], go: "#work", hl: "attend360",
      steps: [{ say: "Attend360 is a corporate attendance product that shows presence, lateness, absence, leave and overtime at a glance. It is in use with Delta State SUBEB, and I designed all seven dashboard areas.", card: { type: "project", slug: "attend360" } }] },
    { k: ["dessaa", "csamp", "permit", "signage", "billboard"], go: "#work", hl: "dessaa-csamp",
      steps: [{ say: "For Delta State's signage agency I designed the website and the CSAMP portal, so every sign and its owner is on one record. Field officers capture signs with photos and GPS, and owners can pay and renew in one place.", card: { type: "project", slug: "dessaa-csamp" } }] },
    { k: ["tech week", "dtw", "festival"], go: "#work", hl: "delta-tech-week",
      steps: [{ say: "Delta Tech Week 2025 was the inaugural technology festival of the Delta State Government. I designed its website, the registration process and the mobile experience. The brand identity was by a separate brand designer.", card: { type: "project", slug: "delta-tech-week" } }] },
    { k: ["light mode", "dark mode", "theme", "too bright", "too dark"], theme: true,
      steps: [{ say: "I switched the theme for you.", card: { type: "text", kicker: "Theme", title: "Theme switched", body: "You can switch again with the sun and moon button in the sidebar." } }] },
    { k: ["contact", "email", "phone", "reach", "hire", "call", "whatsapp"], go: "#contact",
      steps: [{ say: "You can email me at abufocusdesign at gmail dot com, or call 0 8 0 6 1 6 3 7 7 0 2. I am open to full-time remote work, contract and freelance projects. If you are building a product that needs clarity, speed and real results, let's talk.",
        card: { type: "text", kicker: "Contact", title: "Let's talk", body: "Open to full-time remote, contract and freelance work.", buttons: [{ label: "Email me", href: "mailto:abufocusdesign@gmail.com" }, { label: "Call", href: "tel:+2348061637702", ghost: true }] } }] },
    { k: ["earlier", "other work", "more work", "older"], go: "#earlier",
      steps: [{ say: "Here is my earlier work, including TechTaste, the Schoolville platform revamp, ICT-YEP, Oghara Polytechnic and more.", card: { type: "text", kicker: "Earlier work", title: "More projects", body: "I scrolled the page to the earlier work list.", buttons: [{ label: "Go to earlier work", href: "#earlier" }] } }] },
    { k: ["skill", "tool", "figma", "stack", "good at"], go: "#about",
      steps: [{ say: "I work in Figma, Miro, Sketch and Adobe XD. My skills are wireframing, prototyping, interaction design, design systems, user research, personas, journey mapping and usability testing.",
        card: { type: "text", kicker: "Skills", title: "Design tools and methods", body: "Figma · Miro · Sketch · Adobe XD · Wireframing · Prototyping · Design systems · User research · Usability testing" } }] },
    { k: ["mentor", "teach", "student", "train", "nysc"], go: "#about",
      steps: [{ say: "I teach and mentor. I have mentored over two hundred designers, run live community sessions, and I speak at NYSC camps to sensitise young people.", card: { type: "text", kicker: "Giving back", title: "200+ designers mentored", body: "Live community sessions, live design projects, and talks at NYSC camps." } }] },
    { k: ["location", "based", "where are you", "where do you live", "nigeria"],
      steps: [{ say: "I'm based in Delta, Nigeria, and open to full-time remote work, contract and freelance projects.", card: { type: "text", kicker: "Location", title: "Delta, Nigeria", body: "Open to full-time remote, contract and freelance work." } }] },
    { k: ["education", "degree", "university", "qualification"],
      steps: [{ say: "I have a bachelor's degree in Counselling Psychology from Ibrahim Badamasi Babangida University, which shapes how I think about users.", card: { type: "text", kicker: "Education", title: "B.Sc. Counselling Psychology", body: "Ibrahim Badamasi Babangida University, 2011 to 2015." } }] },
    { k: ["work", "project", "portfolio", "case stud", "show me", "see your", "built", "designed"], go: "#work",
      steps: [{ say: "Here is my selected work. These are six products across government, education and SaaS. Tap any one to read its case study.", card: { type: "projects" } }] },
    { k: ["abubakar", "yourself", "your story", "about you", "who are", "who is", "about him", "background", "career", "experience", "journey", "company", "companies", "story", "about this person", "the designer"], go: "#about",
      steps: [
        { say: "I'm Abubakar Mohammed Danladi, a product designer in Delta, Nigeria. Over the past four years I've designed interfaces that balance usability, accessibility and visual appeal, and remove the frustrations users meet, even under tight deadlines.",
          card: { type: "text", kicker: "Story · 1 of 4", title: "Who I am", body: "Product designer (UI/UX), Delta, Nigeria. Four years designing for government, education and SaaS." } },
        { say: "I started as a UI/UX designer at Schoolville, an edtech and digital product consultancy. I ran user research and interviews, built wireframes and prototypes for web and mobile, and worked with product managers, developers, branding and support teams. When the lead designer moved on, I stepped up to lead the design work, representing users in product strategy and explaining the reasons behind each decision.",
          card: { type: "text", kicker: "Story · 2 of 4", title: "How I started", body: "From junior designer at Schoolville to leading the design work, speaking for users in product decisions." } },
        { say: "My ability to iterate fast and work independently took the number of projects I delivered to thirty one within a year, and saved my organisation the cost of hiring more designers. My work spans edtech, foodtech, SaaS, government, real estate and event tech, including Pension360 for the Delta State Bureau of State Pensions, and a youth programme portal for ICT-YEP, designed in one week.",
          card: { type: "text", kicker: "Story · 3 of 4", title: "Results", body: "31 projects in a year. Government, education, SaaS, real estate, event tech.", buttons: [{ label: "See my work", href: "#work" }] } },
        { say: "Outside the screen, I mentor and teach. I have mentored over two hundred designers, run live community sessions, and speak at NYSC camps. I believe good design can change lives, especially in Africa, where human centred, tech driven solutions are urgently needed.",
          card: { type: "text", kicker: "Story · 4 of 4", title: "Why I design", body: "Clarity, humility and progress. Good design can change lives in Africa.", buttons: [{ label: "Contact me", href: "#contact" }, { label: "See my work", href: "#work", ghost: true }] } }
      ] }
  ]
};


/* Cover scenes: a tilted device floating among soft 3D shapes. Colours come from each project's own screens,
   with one small touch of a second colour. device: laptop | phone. flip mirrors the shapes. */
window.SCENES = {
  "pension360":      { device: "laptop", bg: "#2f5f9e", a: "#4b8be8", b: "#b9c5d8", t: "#5fc4ea", cy: "#aebbd2", flip: false },
  "score360":        { device: "phone",  bg: "#e5f1fb", a: "#7ec2ec", b: "#f5c546", t: "#2b6cc4", cy: "#9fd0f0", flip: false },
  "learn360":        { device: "laptop", bg: "#c9d0e2", a: "#1f48a8", b: "#3d63bd", t: "#3fc9ae", cy: "#8fa3d6", flip: true  },
  "attend360":       { device: "laptop", bg: "#dde5f3", a: "#1a44a0", b: "#86a3da", t: "#e0354f", cy: "#1a44a0", flip: false },
  "dessaa-csamp":    { device: "laptop", bg: "#cbcfea", a: "#2d33a3", b: "#8c9fe0", t: "#5b9be8", cy: "#2d33a3", flip: true  },
  "delta-tech-week": { device: "laptop", bg: "#1f3b78", a: "#3f74d6", b: "#b7c6e4", t: "#34c48b", cy: "#9fb3d9", flip: false }
};

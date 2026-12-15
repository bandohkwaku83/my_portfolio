export const profile = {
  name: "Kwaku Bandoh Amankwah",
  shortName: "Kwaku",
  location: "Accra - Ghana",
  email: "Bandohkwaku83@gmail.com",
  phone: "+233 558 840 130",
  github: "https://github.com/Bandoh83",
  socials: {
    x: "https://x.com/",
    whatsapp: "https://wa.me/233558840130",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
  },
  photo: "/images/profile.png",
  headline: "Software Developer",
  heroTagline:
    "Mobile & web interfaces, UI systems, and visual design.",
  summary:
    "Experienced in IT support, frontend development, and graphic design. A proactive, fast learner seeking opportunities to grow and help teams reach their business goals through solid UI, mobile, and web delivery.",
  /** Hero service chips — aligned with project work (mobile, web, UI, visual design, systems) */
  heroHighlights: [
    "Mobile development",
    "Website development",
    "UI/UX design",
    "Graphic design",
    "Dashboards & systems",
  ],
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  links: ProjectLink[];
};

/** Shown on the home Projects grid; the rest appear on /projects. */
export const FEATURED_PROJECTS_COUNT = 3;

export const projects: Project[] = [
  {
    title: "GNEPP Courier — RxHealth",
    description:
      "Courier mobile app for Ghana’s National Electronic Pharmacy Platform (GNEPP): medicine pickup and delivery, secure auth for couriers and pharmacies, maps and route navigation, and workflows aligned with pharmaceutical handling standards.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    stack: ["Flutter", "Maps", "Secure auth"],
    links: [
      { label: "GitLab", href: "https://gitlab.jamsinfra.com/nss/mobile/gnepp_courier/-/tree/development" },
      { label: "Figma", href: "https://www.figma.com/design/nsU7cl9aEjelCXzCRHZN7q/Healthker-courier" },
    ],
  },
  {
    title: "NASIA Core Admin — RxHealth",
    description:
      "Frontend work on a web system for the National Schools Inspectorate Authority (NASIA): interactive dashboards for admins and departmental heads, responsive UI components, and optimized data visualization for inspection analytics and reporting.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    stack: ["Next.js", "React", "Dashboard UI"],
    links: [
      { label: "Live", href: "https://nasia-core-fend.rxhealthbeta.com" },
      { label: "GitLab", href: "https://gitlab.jamsinfra.com/nasia/coreadmin/front-end" },
    ],
  },
  {
    title: "Contributory Health Agency",
    description:
      "Insurance registration mobile app: captures personal and health details with selected plans, offline-first local storage with sync when online, and APIs for dynamic insurance data.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    stack: ["Flutter", "Offline-first", "REST APIs"],
    links: [{ label: "GitHub", href: "https://github.com/Bandoh83/contributory_health_agency" }],
  },
  {
    title: "Cogstec — Fintech UI",
    description:
      "UI design for a fintech product in Figma: intuitive, modern layout and flows tailored to financial tasks and clarity.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    stack: ["Figma", "Fintech", "UI design"],
    links: [{ label: "Figma", href: "https://www.figma.com/design/NnLcxROhzjDHKg1U7mwdoA/Cogstec" }],
  },
  {
    title: "Ndrecruitment — North Devon Recruitment",
    description:
      "Recruitment platform: UI design and development contribution—streamlined job applications and candidate management with responsive layouts for accessibility across devices.",
    image: "/projects/ndrecruitment.png",
    stack: ["Next.js", "Tailwind", "UX"],
    links: [
      { label: "Live", href: "https://ndrecruitment.com" },
      { label: "Figma", href: "https://www.figma.com/design/nZo98lrgrEIATFKHcRkoF2/North-Devon%20-%20Web-UIDesign" },
    ],
  },
  {
    title: "Modello — Cleaning agency",
    description:
      "Website UI for a cleaning agency brand: modern, engaging presentation with strong visual hierarchy and clear service messaging.",
    image: "/projects/modello.png",
    stack: ["Figma", "Web design"],
    links: [
      { label: "Live", href: "https://www.modellogh.com" },
      { label: "Figma", href: "https://www.figma.com/design/nVpTqx903q6FZcr6dvfpBj/Modello-UI-Design" },
    ],
  },
  {
    title: "Sidan",
    description:
      "Mobile app UI for site managers to record project reports and updates, plus an admin dashboard to monitor project progress and manage data—with focus on simple navigation for field and office users.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    stack: ["Figma", "Mobile UI", "Dashboard"],
    links: [{ label: "Figma", href: "https://www.figma.com/design/mIUZAw0zX01YfwOVoQ1CaA/Sidan" }],
  },
  {
    title: "Mahama Care Dashboard — Ghana Medical Trust Fund",
    description:
      "Healthcare dashboard UI/UX in Figma for the Mahama Care initiative: information architecture and navigation with quick actions for benefit balances, session tracking, and key health data.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    stack: ["Figma", "Healthcare", "Dashboard"],
    links: [
      {
        label: "Figma",
        href: "https://www.figma.com/design/uYKM2rgonWjCNck6m03n6o/Mahama-Cares?node-id=0-1&t=Z3YFK2qOUtZkVWoo-1",
      },
    ],
  },
  {
    title: "RX Health App",
    description:
      "Healthcare mobile dashboard and reporting: structured IA for spending, claims history, and inpatient/outpatient usage; data visualization in Figma and Flutter with backend integration for live updates.",
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=80",
    stack: ["Flutter", "Figma", "Healthcare"],
    links: [
      {
        label: "Figma",
        href: "https://www.figma.com/design/o19txS8wF4B7rx7JBdFppg/Rx-health-app?node-id=96-568&t=D6W15gKKleNU3aUF-1",
      },
    ],
  },
  {
    title: "GIA — Ghana Institute of Architects",
    description:
      "Mobile app UI in Figma for a professional membership platform: resources, subscription management, and growth/CPD tracking—with onboarding, dashboard interactions, and defined user flows.",
    image: "/projects/gia.png",
    stack: ["Figma", "Flutter", "Membership"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/gh/app/gia-app/id6755305285" },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.giaghana.app" },
      {
        label: "Figma",
        href: "https://www.figma.com/design/7jVVZMFew5xRWpj6NSFkAF/GIA?node-id=0-1&t=XaSJVeB1QzBqXa1K-1",
      },
    ],
  },
  {
    title: "Scholarzon Student Portal",
    description:
      "Student management system: features for grades, attendance, personal information, and performance history—structured data models and friendly interfaces for academic data.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    stack: ["Flutter", "Mobile", "Education"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/gh/app/scholarzon-student-portal/id6755641093",
      },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.scholarzon.student" },
    ],
  },
  {
    title: "Whispas",
    description:
      "Social dating and community platform: full UI/UX in Figma (flows, wireframes, hi-fi for web and mobile), core features including story feed, AI-assisted matching, community spaces, and real-time messaging—shipped on Google Play and TestFlight.",
    image: "/projects/whispas.png",
    stack: ["Flutter", "Figma", "Social", "Realtime"],
    links: [
      { label: "Website", href: "https://whispas.com/" },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.whispas.app" },
      { label: "TestFlight", href: "https://testflight.apple.com/join/Xf6xagdn" },
    ],
  },
  {
    title: "Onyx Build & Partners",
    description:
      "E-commerce site for a lighting, sanitary ware, and home-solutions brand in Accra: category browsing, product pages, cart and checkout, and booking for interior, product, or showroom consultations, with delivery across Accra.",
    image: "/projects/onyx.jpg",
    stack: ["Next.js", "Tailwind", "E-commerce"],
    links: [{ label: "Live", href: "https://onyxgh.com" }],
  },
  {
    title: "Onyx Inventory",
    description:
      "Inventory system for Onyx Build & Partners Limited: sign in to a dashboard for products, stock, purchases, sales, and expenses, with reports for day-to-day store operations.",
    image: "/projects/onyx-inventory.jpg",
    stack: ["Next.js", "Tailwind", "Dashboard"],
    links: [{ label: "Live", href: "https://inventory.onyxgh.com" }],
  },
  {
    title: "Gido Photography",
    description:
      "Website for a commercial photographer and videographer in Accra: weddings, portraits, maternity, studio, and brand sessions, with a portfolio, rate card, booking, and store.",
    image: "/projects/gido.jpg",
    stack: ["Next.js", "Tailwind", "Photography"],
    links: [{ label: "Live", href: "https://gidophotography.com" }],
  },
  {
    title: "PetroSkill Virtual Learning",
    description:
      "Live virtual learning platform for petroleum engineering and energy careers: instructor-led courses, student accounts, and enrollment, connecting students, graduates, and professionals with experienced instructors.",
    image: "/projects/petroskill.jpg",
    stack: ["WordPress", "TutorLMS", "WooCommerce"],
    links: [{ label: "Live", href: "https://petroskillvirtuallearning.com" }],
  },
  {
    title: "St Joseph Catholic Church",
    description:
      "Church management system for St Joseph Catholic Church, Dompoase: sign in to a dashboard for members, attendance, finance, and day-to-day church administration.",
    image: "/projects/st-joseph.jpg",
    stack: ["Next.js", "Tailwind", "Dashboard"],
    links: [{ label: "Live", href: "https://admin.stjosephcatholicchurchdompoase.com" }],
  },
];

export const featuredProjects = projects.slice(0, FEATURED_PROJECTS_COUNT);
export const moreProjects = projects.slice(FEATURED_PROJECTS_COUNT);

export type ExperienceHighlight = { title: string; description: string };

export type Experience = {
  period: string;
  role: string;
  company: string;
  details: string;
  /** Short label for the selectable list (left column). */
  listLabel: string;
  /** Lucide icon key — mapped in the experience section. */
  listIcon: "briefcase" | "smartphone" | "graduation" | "network";
  highlights: ExperienceHighlight[];
};

export const experiences: Experience[] = [
  {
    period: "Nov 2023 – Oct 2025",
    role: "Frontend Developer (National Service)",
    company: "RX Health Info Systems — Accra, Ghana",
    details:
      "Responsive UIs for mobile and web, high-fidelity mockups and prototypes, integrations (Google Maps, Mapbox, Gemini AI with E2E encryption), and alignment of frontend work with business goals.",
    listLabel: "Frontend Developer — RX Health",
    listIcon: "briefcase",
    highlights: [
      {
        title: "Product-ready UI",
        description:
          "Responsive interfaces for web and mobile, high-fidelity mockups, and prototypes that stayed aligned with how the product was meant to ship.",
      },
      {
        title: "Maps & real-world flows",
        description:
          "Built location-aware experiences with Google Maps and Mapbox so users could complete tasks in the field, not only on a static screen.",
      },
      {
        title: "Secure integrations",
        description:
          "Connected Gemini AI and other services with attention to encryption and sensible data handling where it mattered for the product.",
      },
      {
        title: "Business-aligned delivery",
        description:
          "Worked with stakeholders so frontend decisions supported goals, timelines, and what teams needed to measure—not just what looked good in a mockup.",
      },
    ],
  },
  {
    period: "Sep 2021 – Aug 2024",
    role: "Front-End Developer",
    company: "Flex IT Solutions",
    details:
      "Responsive mobile apps for iOS and Android, HTML, Tailwind, JavaScript, and Next.js from design to production, performance-focused sites, and R&D for proof-of-concept features.",
    listLabel: "Front-End Developer — Flex IT",
    listIcon: "smartphone",
    highlights: [
      {
        title: "Mobile-first delivery",
        description:
          "Shipped responsive apps for iOS and Android with layouts tuned for touch, small screens, and inconsistent networks.",
      },
      {
        title: "Modern web stack",
        description:
          "Used HTML, Tailwind, JavaScript, and Next.js end to end—from early layouts through production builds.",
      },
      {
        title: "Performance on the web",
        description:
          "Focused on fast, maintainable sites and patterns that stayed usable as requirements and content grew.",
      },
      {
        title: "R&D & early ideas",
        description:
          "Explored proof-of-concept work so teams could test ideas quickly before committing to full delivery.",
      },
    ],
  },
  {
    period: "Oct 2021 – Jan 2022",
    role: "Intern — Software Department",
    company: "University IT Services (UITS), KNUST",
    details:
      "Next.js web apps, database design and queries, C# development, and QA support for the Central Admissions Processing System (CAPS).",
    listLabel: "Software Intern — UITS, KNUST",
    listIcon: "graduation",
    highlights: [
      {
        title: "Internal applications",
        description:
          "Contributed to Next.js web apps used internally so staff and students could complete workflows reliably.",
      },
      {
        title: "Data & persistence",
        description:
          "Helped with database design and queries so features had a solid foundation under the UI.",
      },
      {
        title: "Backend tooling",
        description:
          "Worked with C# in support of existing systems and integrations alongside the admissions platform.",
      },
      {
        title: "QA for admissions",
        description:
          "Supported testing for the Central Admissions Processing System (CAPS) to catch issues before they reached users.",
      },
    ],
  },
  {
    period: "Jul 2020 – Dec 2020",
    role: "Intern IT Personnel",
    company: "Vodafone Ghana — Adum, Kumasi",
    details:
      "Network installation and cabling, hardware/software troubleshooting, maintenance, and creative problem-solving for connectivity challenges.",
    listLabel: "IT Intern — Vodafone Ghana",
    listIcon: "network",
    highlights: [
      {
        title: "Installations & cabling",
        description:
          "Assisted with network installation and structured cabling so sites were ready for stable service.",
      },
      {
        title: "Hardware & software support",
        description:
          "Troubleshooting and maintenance across common issues so outages and friction didn’t linger for users.",
      },
      {
        title: "Field reliability",
        description:
          "Worked on the ground in retail and site context where fixes had to hold up in real use, not only in theory.",
      },
      {
        title: "Problem-solving under pressure",
        description:
          "Focused on clear diagnosis and practical fixes when connectivity or kit failed during the business day.",
      },
    ],
  },
];

export const education = [
  {
    period: "2019 – 2023",
    credential: "BSc. Computer Science",
    school: "Kwame Nkrumah University of Science and Technology (KNUST), Kumasi",
  },
  {
    period: "2017 – 2019",
    credential: "General Science — WASSCE",
    school: "St. Hubert Seminary Senior High School (SAHUSS), Kumasi",
  },
  {
    period: "2015 – 2017",
    credential: "BECE",
    school: "Good Shepherd R/C J.H.S., Kumasi",
  },
];

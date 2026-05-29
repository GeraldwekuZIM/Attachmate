import type {
  ActivityItem,
  AuthUser,
  Company,
  CvDocument,
  InternshipField,
  InternshipListing,
  LandingContent,
  Profile,
  Reminder,
  Testimonial,
  TrackedApplication,
} from "@/types";

export const internshipFields: InternshipField[] = [
  "Software Engineering",
  "IT Support",
  "Data & Analytics",
  "Marketing",
  "Cybersecurity",
  "UI/UX Design",
  "Finance",
  "Operations",
];

export const internshipLocations = [
  "Harare",
  "Bulawayo",
  "Mutare",
  "Gweru",
  "Masvingo",
  "Remote",
];

export const companies: Company[] = [
  {
    id: "econet",
    name: "Econet Wireless Zimbabwe",
    industry: "Telecommunications",
    location: "Harare",
    size: "Enterprise",
    website: "https://www.econet.co.zw",
    description:
      "A leading telecommunications company investing in digital products, mobile money, and student talent pipelines.",
    logoLetters: "EW",
  },
  {
    id: "liquid",
    name: "Liquid Intelligent Technologies",
    industry: "Technology Infrastructure",
    location: "Harare",
    size: "Enterprise",
    website: "https://www.liquid.tech",
    description:
      "Pan-African technology infrastructure provider with graduate-friendly teams across networks, cloud, and digital services.",
    logoLetters: "LI",
  },
  {
    id: "old-mutual",
    name: "Old Mutual Zimbabwe",
    industry: "Financial Services",
    location: "Harare",
    size: "Enterprise",
    website: "https://www.oldmutual.co.zw",
    description:
      "Regional financial group offering technology, analytics, marketing, and operations exposure for graduate trainees.",
    logoLetters: "OM",
  },
  {
    id: "seedco",
    name: "Seed Co",
    industry: "Agritech",
    location: "Harare",
    size: "Large",
    website: "https://www.seedcogroup.com",
    description:
      "Innovation-led agribusiness modernising operations, analytics, and digital platforms for agriculture across Africa.",
    logoLetters: "SC",
  },
  {
    id: "delta",
    name: "Delta Corporation",
    industry: "Manufacturing",
    location: "Harare",
    size: "Enterprise",
    website: "https://www.delta.co.zw",
    description:
      "Consumer goods leader with internships spanning IT, analytics, operations, and process improvement.",
    logoLetters: "DC",
  },
  {
    id: "zimnat",
    name: "Zimnat",
    industry: "Insurance",
    location: "Bulawayo",
    size: "Large",
    website: "https://www.zimnat.co.zw",
    description:
      "Insurance and financial wellness business investing in customer operations, tech, and graduate development.",
    logoLetters: "ZN",
  },
  {
    id: "telone",
    name: "TelOne",
    industry: "Telecommunications",
    location: "Harare",
    size: "Enterprise",
    website: "https://www.telone.co.zw",
    description:
      "Connectivity provider with infrastructure, cybersecurity, and support opportunities for attachment students.",
    logoLetters: "TO",
  },
  {
    id: "powertel",
    name: "Powertel Communications",
    industry: "Communications",
    location: "Harare",
    size: "Large",
    website: "https://www.powertel.co.zw",
    description:
      "Broadband and enterprise services provider building future-ready teams across support, systems, and data.",
    logoLetters: "PT",
  },
];

export const internshipListings: InternshipListing[] = [
  {
    id: "internship-1",
    slug: "software-development-intern-econet",
    title: "Software Development Intern",
    companyId: "econet",
    company: "Econet Wireless Zimbabwe",
    location: "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "Software Engineering",
    duration: "6 months",
    deadline: "2026-05-08",
    postedAt: "2026-04-15",
    summary:
      "Join Econet's product engineering squad to support internal tools, automation workflows, and student-facing digital products.",
    description:
      "You will work alongside product engineers and analysts to ship internal dashboards, improve API integrations, and contribute to frontend experiences that simplify operational work. This role is ideal for students who want practical product-building exposure inside a fast-moving team.",
    requirements: [
      "Studying Computer Science, Software Engineering, Information Systems, or a related field",
      "Comfortable with JavaScript or TypeScript fundamentals",
      "Able to work on structured tasks, document progress, and collaborate with mentors",
    ],
    preferredQualifications: [
      "Experience building a small web or mobile project",
      "Understanding of Git and collaborative development workflows",
      "Interest in user-centered product thinking",
    ],
    skills: ["TypeScript", "React", "APIs", "Git", "Problem solving"],
    applicationUrl: "https://example.com/jobs/software-development-intern-econet",
    targetGraduationYears: [2026, 2027, 2028],
    featured: true,
  },
  {
    id: "internship-2",
    slug: "it-support-intern-telone",
    title: "IT Support Intern",
    companyId: "telone",
    company: "TelOne",
    location: "Harare",
    country: "Zimbabwe",
    mode: "On-site",
    compensation: "Paid",
    field: "IT Support",
    duration: "4 months",
    deadline: "2026-05-01",
    postedAt: "2026-04-12",
    summary:
      "Support service desk operations, hardware troubleshooting, and user support processes for a national telecom team.",
    description:
      "This attachment places you inside the internal support unit where you will help diagnose desktop issues, prepare equipment, and document ticket resolutions. Strong communication matters as much as technical curiosity.",
    requirements: [
      "Currently enrolled in an IT, Computer Engineering, or Information Systems program",
      "Basic understanding of operating systems and networking concepts",
      "Able to support users professionally and communicate clearly",
    ],
    preferredQualifications: [
      "Hands-on practice with hardware setup or campus lab support",
      "Familiarity with troubleshooting structured issues",
      "Comfort with documentation and service desk etiquette",
    ],
    skills: ["Troubleshooting", "Windows", "Networking", "Communication"],
    applicationUrl: "https://example.com/jobs/it-support-intern-telone",
    targetGraduationYears: [2026, 2027, 2028],
  },
  {
    id: "internship-3",
    slug: "data-analyst-intern-old-mutual",
    title: "Data Analyst Intern",
    companyId: "old-mutual",
    company: "Old Mutual Zimbabwe",
    location: "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "Data & Analytics",
    duration: "6 months",
    deadline: "2026-05-15",
    postedAt: "2026-04-17",
    summary:
      "Support analytics reporting, insight preparation, and dashboard updates for customer and operations teams.",
    description:
      "You will assist with cleaning data, preparing monthly reports, and identifying trends that inform decisions across the business. The role offers exposure to analytics workflows in a regulated, professional environment.",
    requirements: [
      "Studying Statistics, Data Science, Computer Science, Economics, or related disciplines",
      "Strong spreadsheet ability and comfort working with numbers",
      "Attention to detail and confidence presenting findings clearly",
    ],
    preferredQualifications: [
      "Exposure to SQL, Power BI, or Python notebooks",
      "Good storytelling with data and structured written communication",
      "Curiosity about financial services and customer behaviour",
    ],
    skills: ["SQL", "Excel", "Power BI", "Analysis", "Presentation"],
    applicationUrl: "https://example.com/jobs/data-analyst-intern-old-mutual",
    targetGraduationYears: [2025, 2026, 2027],
    featured: true,
  },
  {
    id: "internship-4",
    slug: "marketing-social-media-intern-zimnat",
    title: "Marketing and Social Media Intern",
    companyId: "zimnat",
    company: "Zimnat",
    location: "Bulawayo",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "Marketing",
    duration: "3 months",
    deadline: "2026-05-20",
    postedAt: "2026-04-14",
    summary:
      "Help craft student-friendly campaigns, manage social content calendars, and report on campaign performance.",
    description:
      "You will support the brand and digital team with social media scheduling, campaign coordination, and content performance reviews. It suits someone who blends creativity with organisation and follows what resonates online.",
    requirements: [
      "Studying Marketing, Media, Communications, or Business-related fields",
      "Confident writing concise copy and planning content",
      "Comfortable working with campaign trackers and deadlines",
    ],
    preferredQualifications: [
      "Portfolio of social media posts or design snippets",
      "Experience with Canva, Adobe Express, or similar tools",
      "Interest in youth audiences and employer branding",
    ],
    skills: ["Content planning", "Campaign reporting", "Canva", "Copywriting"],
    applicationUrl: "https://example.com/jobs/marketing-social-media-intern-zimnat",
    targetGraduationYears: [2026, 2027, 2028],
  },
  {
    id: "internship-5",
    slug: "cybersecurity-intern-liquid",
    title: "Cybersecurity Intern",
    companyId: "liquid",
    company: "Liquid Intelligent Technologies",
    location: "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "Cybersecurity",
    duration: "6 months",
    deadline: "2026-05-11",
    postedAt: "2026-04-18",
    summary:
      "Rotate through security monitoring, awareness support, and incident triage in a modern infrastructure environment.",
    description:
      "This role introduces you to real-world security operations. You will support SOC analysts with escalations, awareness material, and operational checks while learning how risk and response work in practice.",
    requirements: [
      "Studying Cybersecurity, Computer Science, Networking, or related fields",
      "Understanding of networking fundamentals and security concepts",
      "Strong curiosity, professionalism, and ability to handle sensitive work",
    ],
    preferredQualifications: [
      "Lab experience with Linux or networking tools",
      "Interest in SIEM workflows and secure systems",
      "Security club, CTF, or self-study experience",
    ],
    skills: ["Networking", "Linux", "Security fundamentals", "Risk awareness"],
    applicationUrl: "https://example.com/jobs/cybersecurity-intern-liquid",
    targetGraduationYears: [2026, 2027],
    featured: true,
  },
  {
    id: "internship-6",
    slug: "ui-ux-design-intern-seedco",
    title: "UI/UX Design Intern",
    companyId: "seedco",
    company: "Seed Co",
    location: "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Paid",
    field: "UI/UX Design",
    duration: "4 months",
    deadline: "2026-05-13",
    postedAt: "2026-04-13",
    summary:
      "Support design research, low-fidelity prototyping, and internal product interface improvements.",
    description:
      "You will partner with product and operations teams to map user journeys, tidy interface flows, and prepare design assets for implementation. The role is great for students building their first professional design portfolio.",
    requirements: [
      "Studying Design, Human Computer Interaction, Computer Science, or related disciplines",
      "Basic portfolio or design samples available for review",
      "Comfortable taking feedback and iterating quickly",
    ],
    preferredQualifications: [
      "Figma familiarity and interest in design systems",
      "Awareness of accessibility and usability basics",
      "Ability to communicate design rationale clearly",
    ],
    skills: ["Figma", "Wireframing", "Usability", "Visual design"],
    applicationUrl: "https://example.com/jobs/ui-ux-design-intern-seedco",
    targetGraduationYears: [2026, 2027, 2028],
  },
  {
    id: "internship-7",
    slug: "finance-operations-intern-delta",
    title: "Finance and Operations Intern",
    companyId: "delta",
    company: "Delta Corporation",
    location: "Harare",
    country: "Zimbabwe",
    mode: "On-site",
    compensation: "Paid",
    field: "Finance",
    duration: "5 months",
    deadline: "2026-05-06",
    postedAt: "2026-04-11",
    summary:
      "Learn business reporting, reconciliations, and operations support inside a high-volume enterprise environment.",
    description:
      "This role blends operational reporting with finance exposure. You will assist teams with reconciliations, spreadsheet packs, and process improvements while learning how large organisations manage accuracy and control.",
    requirements: [
      "Studying Accounting, Finance, Business, Economics, or related fields",
      "Strong spreadsheet and organisational skills",
      "Reliable communication and deadline awareness",
    ],
    preferredQualifications: [
      "Excel modelling or bookkeeping exposure",
      "Strong numeracy and analytical thinking",
      "Interest in operational efficiency",
    ],
    skills: ["Excel", "Reporting", "Reconciliation", "Operations"],
    applicationUrl: "https://example.com/jobs/finance-operations-intern-delta",
    targetGraduationYears: [2025, 2026, 2027],
  },
  {
    id: "internship-8",
    slug: "network-operations-intern-powertel",
    title: "Network Operations Intern",
    companyId: "powertel",
    company: "Powertel Communications",
    location: "Harare",
    country: "Zimbabwe",
    mode: "On-site",
    compensation: "Paid",
    field: "Operations",
    duration: "6 months",
    deadline: "2026-05-18",
    postedAt: "2026-04-09",
    summary:
      "Support network documentation, maintenance coordination, and technical operations reporting.",
    description:
      "You will work with network teams to organise maintenance schedules, update operational documentation, and support incident reporting. The experience offers a practical introduction to telecom operations and team workflows.",
    requirements: [
      "Studying Telecommunications, Information Systems, Computer Engineering, or related fields",
      "Good organisational skills and comfort with technical environments",
      "Attention to detail and eagerness to learn operational processes",
    ],
    preferredQualifications: [
      "Understanding of network terminology and monitoring basics",
      "Experience using spreadsheets and issue trackers",
      "Strong coordination and communication habits",
    ],
    skills: ["Documentation", "Operations", "Networking", "Coordination"],
    applicationUrl: "https://example.com/jobs/network-operations-intern-powertel",
    targetGraduationYears: [2026, 2027, 2028],
  },
  {
    id: "internship-9",
    slug: "product-analyst-intern-liquid",
    title: "Product Analyst Intern",
    companyId: "liquid",
    company: "Liquid Intelligent Technologies",
    location: "Remote",
    country: "Zimbabwe",
    mode: "Remote",
    compensation: "Paid",
    field: "Data & Analytics",
    duration: "4 months",
    deadline: "2026-05-24",
    postedAt: "2026-04-16",
    summary:
      "Help product leads analyse usage patterns, improve reporting, and translate student feedback into insights.",
    description:
      "A flexible, remote-friendly internship for students who enjoy turning data into product insights. You will support weekly reporting, basic market scans, and feature feedback reviews.",
    requirements: [
      "Comfortable with spreadsheets and basic analytical thinking",
      "Strong written communication and attention to detail",
      "Able to work independently and manage deadlines remotely",
    ],
    preferredQualifications: [
      "Interest in product, startups, or digital platforms",
      "Familiarity with dashboards, SQL, or user research notes",
      "Strong curiosity about customer behaviour",
    ],
    skills: ["Analysis", "Excel", "Product thinking", "Reporting"],
    applicationUrl: "https://example.com/jobs/product-analyst-intern-liquid",
    targetGraduationYears: [2025, 2026, 2027],
  },
  {
    id: "internship-10",
    slug: "graduate-it-intern-seedco",
    title: "Graduate IT Intern",
    companyId: "seedco",
    company: "Seed Co",
    location: "Harare",
    country: "Zimbabwe",
    mode: "Hybrid",
    compensation: "Unpaid",
    field: "IT Support",
    duration: "3 months",
    deadline: "2026-04-28",
    postedAt: "2026-04-08",
    summary:
      "An entry-level attachment supporting internal systems, documentation, and technology onboarding.",
    description:
      "You will assist the internal technology team with structured user support, device preparation, and documentation hygiene. This role is especially suited to students seeking their first formal work experience.",
    requirements: [
      "Studying Information Systems, Computer Science, or a related field",
      "Reliable communication and willingness to learn quickly",
      "Comfort with common productivity tools and basic troubleshooting",
    ],
    preferredQualifications: [
      "Campus or volunteer support experience",
      "Strong organisation and note-taking habits",
      "Interest in enterprise systems and support workflows",
    ],
    skills: ["Support", "Documentation", "Systems", "Communication"],
    applicationUrl: "https://example.com/jobs/graduate-it-intern-seedco",
    targetGraduationYears: [2026, 2027, 2028],
  },
];

export const defaultAuthUser: AuthUser = {
  email: "demo@attachmate.app",
  mode: "demo",
};

export const defaultProfile: Profile = {
  fullName: "Tariro Moyo",
  school: "University of Zimbabwe",
  degree: "BSc Computer Science",
  graduationYear: 2026,
  preferredFields: ["Software Engineering", "Data & Analytics", "Cybersecurity"],
  preferredLocation: "Harare",
  phone: "+263 78 200 1456",
  hasCv: true,
  skills: ["React", "TypeScript", "SQL", "Figma", "Python"],
  interests: ["Student communities", "Product design", "Automation"],
  about:
    "Final-year student focused on building practical tools that improve access to opportunities for young people.",
};

export const defaultApplications: TrackedApplication[] = [
  {
    id: "application-1",
    internshipId: "internship-1",
    title: "Software Development Intern",
    company: "Econet Wireless Zimbabwe",
    location: "Harare",
    status: "Interview",
    notes: "Completed technical assessment and preparing for final conversation with the engineering lead.",
    appliedAt: "2026-04-10",
    deadline: "2026-05-08",
    followUpDate: "2026-04-24",
    contactName: "Nyasha B.",
    contactEmail: "graduates@econet.example.com",
    source: "AttachMate recommendation",
    createdAt: "2026-04-09",
    lastUpdated: "2026-04-18",
  },
  {
    id: "application-2",
    internshipId: "internship-3",
    title: "Data Analyst Intern",
    company: "Old Mutual Zimbabwe",
    location: "Harare",
    status: "Applied",
    notes: "Submitted CV and cover letter. Waiting for shortlist communication.",
    appliedAt: "2026-04-16",
    deadline: "2026-05-15",
    followUpDate: "2026-04-29",
    contactName: "Talent Team",
    contactEmail: "careers@oldmutual.example.com",
    source: "Saved internships",
    createdAt: "2026-04-15",
    lastUpdated: "2026-04-16",
  },
  {
    id: "application-3",
    internshipId: "internship-5",
    title: "Cybersecurity Intern",
    company: "Liquid Intelligent Technologies",
    location: "Harare",
    status: "Interested",
    notes: "Need to tailor CV toward networking and security labs before applying.",
    deadline: "2026-05-11",
    followUpDate: "2026-04-25",
    source: "AttachMate recommendation",
    createdAt: "2026-04-19",
    lastUpdated: "2026-04-19",
  },
  {
    id: "application-4",
    title: "Operations Support Intern",
    company: "NMB Bank",
    location: "Harare",
    status: "Rejected",
    notes: "Role was filled earlier. Use feedback to tighten the professional summary and achievements section.",
    appliedAt: "2026-03-28",
    followUpDate: "2026-04-07",
    source: "Manual entry",
    createdAt: "2026-03-26",
    lastUpdated: "2026-04-07",
  },
];

export const defaultSavedInternshipIds = [
  "internship-5",
  "internship-6",
  "internship-9",
];

export const defaultReminders: Reminder[] = [
  {
    id: "reminder-1",
    label: "Follow up on Econet interview prep",
    date: "2026-04-24",
    type: "follow-up",
    relatedApplicationId: "application-1",
  },
  {
    id: "reminder-2",
    label: "Submit Cybersecurity Intern application",
    date: "2026-04-25",
    type: "deadline",
    relatedApplicationId: "application-3",
  },
];

export const defaultActivities: ActivityItem[] = [
  {
    id: "activity-1",
    type: "tracker",
    title: "Econet moved to interview stage",
    detail: "You now have an interview-stage application in progress.",
    timestamp: "2026-04-18T09:10:00.000Z",
  },
  {
    id: "activity-2",
    type: "cv",
    title: "CV updated with React capstone project",
    detail: "Your CV completion score improved after adding a quantified project outcome.",
    timestamp: "2026-04-17T15:45:00.000Z",
  },
  {
    id: "activity-3",
    type: "save",
    title: "Saved Cybersecurity Intern",
    detail: "Added Liquid Intelligent Technologies to your shortlist.",
    timestamp: "2026-04-16T12:22:00.000Z",
  },
];

export const defaultCv: CvDocument = {
  template: "modern",
  personalDetails: {
    fullName: "Tariro Moyo",
    email: "tariro.moyo@email.com",
    phone: "+263 78 200 1456",
    location: "Harare, Zimbabwe",
    links: "linkedin.com/in/tariromoyo | github.com/tariromoyo",
  },
  summary:
    "Final-year Computer Science student building practical digital products for student productivity and employability. Strong foundation in frontend engineering, analytics, and collaborative problem solving with experience delivering small web apps and data dashboards.",
  education: [
    {
      institution: "University of Zimbabwe",
      qualification: "BSc Computer Science",
      dateRange: "2022 - 2026",
      detail: "Relevant modules: software engineering, databases, information security, data structures.",
    },
  ],
  skills: ["TypeScript", "React", "Next.js", "SQL", "Python", "Figma", "Git"],
  projects: [
    {
      title: "Campus Events Hub",
      role: "Frontend Developer",
      detail:
        "Built a responsive student events web app that improved event discovery using search, tags, and reminders.",
      technologies: "Next.js, Tailwind CSS, Supabase",
    },
  ],
  workExperience: [
    {
      company: "Student Innovation Lab",
      role: "Volunteer Product Builder",
      dateRange: "2025 - Present",
      highlights:
        "Coordinated a four-student team, shipped a prototype mentor booking flow, and documented weekly product updates.",
    },
  ],
  certifications: [
    {
      title: "Google Data Analytics Foundations",
      issuer: "Coursera",
      year: "2025",
    },
  ],
  achievements: [
    {
      title: "Hackathon finalist",
      detail: "Placed in the top 5 at the 2025 Youth Digital Solutions Challenge.",
    },
  ],
  references: [
    {
      name: "Dr. M. Chikodzi",
      role: "Lecturer, University of Zimbabwe",
      contact: "Available on request",
    },
  ],
};

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Rudo G.",
    role: "Industrial Attachment Student",
    quote:
      "AttachMate made it easy to stop guessing. I knew what to apply for, what was still open, and what my CV still needed.",
  },
  {
    id: "t-2",
    name: "Kudzanai T.",
    role: "Recent Graduate in ICT",
    quote:
      "The tracker is the part I kept returning to. It turned a messy spreadsheet into something I actually wanted to update.",
  },
  {
    id: "t-3",
    name: "Linda M.",
    role: "Career Services Officer",
    quote:
      "This feels like a product students would genuinely adopt because it combines discovery, structure, and CV support in one flow.",
  },
];

export const landingMetrics = [
  { label: "Active internship leads", value: "48+" },
  { label: "Student-ready CV templates", value: "3" },
  { label: "Average weekly deadline prompts", value: "12" },
];

export const howItWorksSteps = [
  {
    title: "Set your preferences",
    description:
      "Tell AttachMate what you study, where you want to intern, and the fields you care about most.",
  },
  {
    title: "Discover and shortlist",
    description:
      "Browse curated internship listings, compare roles quickly, and save the best opportunities before they disappear.",
  },
  {
    title: "Track and improve",
    description:
      "Move applications through your pipeline, tighten your CV, and keep deadlines under control from one dashboard.",
  },
];

export const landingContent: LandingContent = {
  heroEyebrow: "Built for Zimbabwean students first",
  heroTitle:
    "Find internships, track every application, and build a CV that actually gets noticed.",
  heroDescription:
    "AttachMate gives students and first-time job seekers one calm, polished workspace to discover opportunities, stay organized, and improve how they present themselves.",
  finalCtaEyebrow: "Ready to demo",
  finalCtaTitle:
    "A focused career platform students would actually return to",
  finalCtaDescription:
    "AttachMate combines discovery, organization, and CV support in one polished flow that feels credible to students, schools, and early partners.",
  metrics: landingMetrics,
  howItWorksSteps,
  testimonials,
};

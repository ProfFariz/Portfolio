export const profile = {
  name: "Amirul Fariz Bin Zahari",
  title: "Computer Science graduate · Software developer",
  location: "Lekir, Perak, Malaysia",
  email: "amirulfariz901@gmail.com",
  phone: "0175564825",
  github: "https://github.com/ProfFariz",
  linkedin: "https://www.linkedin.com/in/amirul-fariz-999833278",
  resume: "/amirul-fariz-resume.pdf",
  summary: [
    "I graduated in Computer Science from Universiti Teknologi MARA. I build web and mobile applications, drawing on my background in software engineering, technical architecture and systems design. My work spans programming, database management and query optimization.",
    "I specialize in AI development and data analysis. I use intelligent models and complex datasets to build applications that can scale. I work with modern frameworks and agile teams to deliver software on tight timelines.",
  ],
};

export const education = [
  { degree: "Bachelor of Computer Science (Hons)", period: "Mar 2024 – Jul 2026", cgpa: "3.57" },
  { degree: "Diploma of Computer Science", period: "Oct 2021 – Mar 2024", cgpa: "3.23" },
];

export const coursework = [
  "Software Engineering", "Database Engineering", "Data Structures",
  "Enterprise Programming", "Image Processing", "Computer Security",
  "Artificial Intelligence Algorithms",
];

export const internships = [
  {
    organization: "PJIM&A",
    location: "UiTM Perak",
    period: "Mar 2026 – Jul 2026",
    highlights: [
      "Built and deployed a centralized Department Dashboard Portal for UiTM Perak so eight divisions could track performance in one place.",
      "Gathered requirements from eight department leaders and built responsive analytics views that gave them faster access to real-time performance data.",
    ],
  },
  {
    organization: "FSKM UiTM Perak",
    location: "Tapah, Perak",
    period: "Mar 2026 – Jul 2026",
    highlights: [
      "Co-developed an AI virtual receptionist for UiTM Perak. I researched and integrated interactive avatars and speech technology to make conversations more natural.",
      "Helped build a demonstration chatbot receptionist for Hospital An-Nur. I organized web content into a knowledge base so the chatbot could answer common patient questions automatically.",
      "Helped design the frontend for AiMI, a mental health support app. I worked with the team to make user flows and interface components more accessible.",
    ],
  },
  {
    organization: "Madani IT Solutions",
    location: "Ipoh, Perak",
    period: "Sep 2023 – Mar 2024",
    highlights: [
      "Helped build e-Hartanah, a web-based property management system for Majlis Agama Islam Negeri Pulau Pinang that digitizes Wakaf and Baitulmal records.",
      "Built a responsive frontend with HTML, CSS and Bootstrap and integrated backend logic with Laravel (PHP).",
      "Designed MySQL schemas and queries to manage relationships in the Land Development and Asset Registration modules.",
      "Built interactive analytics dashboards with Chart.js and automated PDF reporting with TCPDF and DOMPDF.",
      "Used GitHub for version control and team coordination in an agile development team.",
    ],
  },
];

export const leadership = {
  name: "SULAM International Project",
  location: "Universiti Teknologi MARA, Tapah Campus",
  role: "Head of Activity & Protocol",
  period: "Nov 2025",
  highlights: [
    "Designed and ran Cyber Quest, a treasure hunt that taught cybersecurity awareness through game challenges.",
    "Managed event protocol and served as lead facilitator, coordinating activities and keeping participants involved.",
  ],
};

export type Project = {
  id: "rscan" | "dashboard" | "mathivity" | "trends";
  title: string;
  shortTitle?: string;
  subtitle: string;
  highlights: string[];
  stack: string[];
  screenshots: { src: string; alt: string }[];
  href?: string;
  linkLabel?: string;
  github?: string;
};

// Screenshots use public paths. The first image doubles as the cover.
export const projects: Project[] = [
  {
    id: "rscan",
    screenshots: [],
    title: "RScan",
    subtitle: "Computer Vision Receipt Scanner",
    highlights: [
      "Built and deployed a Streamlit app that reads merchant names, dates and totals from receipts using RapidOCR and EasyOCR.",
      "Used OpenCV to correct upside-down receipts, low-contrast text and skewed lines.",
      "Added an editable review form, duplicate detection, searchable SQLite receipt history and CSV export.",
      "When RapidOCR misses a field, EasyOCR tries again. The app flags uncertain totals for review.",
    ],
    stack: ["Streamlit", "OpenCV", "RapidOCR", "EasyOCR", "SQLite"],
  },
  {
    id: "dashboard",
    screenshots: [],
    shortTitle: "UiTM Perak Dashboard",
    title: "UiTM Perak Centralized Department Dashboard Hub & KIP Monitoring System",
    subtitle: "Performance tracking across eight divisions",
    highlights: [
      "Built a responsive portal and eight independent department dashboards with HTML, CSS and vanilla JavaScript.",
      "Wrote Python scripts to parse Excel configuration workbooks and generate lightweight JSON and JavaScript databases.",
      "Created custom Excel templates so each department could enter data and track its own progress.",
    ],
    stack: ["JavaScript", "Python", "HTML", "CSS", "Excel", "JSON"],
  },
  {
    id: "mathivity",
    screenshots: [],
    title: "Mathivity",
    subtitle: "Mathematical Tower Defense 2D Game",
    highlights: [
      "Built an educational game in Godot with GDScript that combines tower defense strategy with interactive mathematics quizzes.",
      "Programmed adaptive quiz difficulty, custom enemy pathfinding and a dynamic upgrade shop.",
      "Organized scene hierarchies, managed node lifecycles and handled serialization to improve performance and reliability.",
    ],
    stack: ["Godot", "GDScript"],
    href: "https://amirulgodot.itch.io/mathivity",
    linkLabel: "Play on itch.io",
  },
  {
    id: "trends",
    screenshots: [],
    shortTitle: "Global Suicide Trends",
    title: "Global Suicide Trends Visualization & Analysis (1995–2016)",
    subtitle: "6.7 million recorded cases, 1995–2016",
    highlights: [
      "Designed an interactive dashboard in Navicat Chart Premium to explore trends across 6.7 million recorded cases.",
      "Used Python, Pandas and NumPy to clean the data and engineer features, including generational cohorts and normalized suicide rates.",
    ],
    stack: ["Navicat Chart Premium", "Python", "Pandas", "NumPy"],
  },
];

export const skills = [
  { group: "Programming", items: ["C++", "Java (OOP)", "PHP", "JavaScript", "TypeScript", "Python", "GDScript (Godot)", "SQL", "HTML5/CSS3"] },
  { group: "Frameworks & Libraries", items: ["Streamlit", "OpenCV", "RapidOCR", "EasyOCR"] },
  { group: "Databases & BaaS", items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Firebase"] },
  { group: "Cloud & DevOps", items: ["Docker", "Cloudflare", "GitHub", "Streamlit Community Cloud"] },
  { group: "Developer Tools", items: ["VS Code", "PyCharm", "Eclipse", "Godot Engine"] },
  { group: "AI Agentic Tools", items: ["Antigravity", "Codex", "OpenCode", "Cursor", "GitHub Copilot"] },
  { group: "Languages", items: ["Malay (Native)", "English (Proficient)"] },
];

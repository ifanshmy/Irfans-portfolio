const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export type ProjectModelKind = "gyro" | "steering" | "smartplug" | "cnc";

export type ProjectCaseStudy = {
  problem: string[];
  role: string[];
  process: { title: string; detail: string }[];
  result: string[];
  builtWith: string[];
  specs: [string, string][];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: number;
  category: string;
  role: string;
  summary: string;
  tags: string[];
  updated: string;
  repoUrl: string;
  liveUrl?: string;
  modelKind: ProjectModelKind;
  metrics: { label: string; value: string }[];
  caseStudy: ProjectCaseStudy;
};

export type ExperienceItem = {
  period: string;
  title: string;
  organization: string;
  summary: string;
};

export type AchievementItem = {
  year: string;
  title: string;
  badge: string;
  detail: string;
};

export type HobbyItem = {
  title: string;
  summary: string;
  tools: string;
};

export type PhotoFrameItem = {
  id: string;
  src?: string;
  alt: string;
  aspect: "portrait" | "landscape" | "wide";
  tone: "warm" | "stone" | "slate" | "sand";
  tag: string;
};

export const site = {
  name: "Irfan Syahmi",
  fullName: "Irfan Syahmi Bin Norazman",
  role: "Mechanical Engineering & IoT Builder",
  positioning:
    "3rd-year Mechanical Engineering student at UKM skilled in 3D CAD, FEA, and IoT integration — turning engineering ideas into hardware and calm web software.",
  location: "Seremban & Bangi, Malaysia",
  availability: "Seeking practical internship · 27 July – 2 Oct 2026",
  url: "https://ifanshmy.github.io/Irfans-portfolio",
  email: "irfannorazaman@gmail.com",
  linkedin: "https://www.linkedin.com/in/irfansyahminorazman",
  whatsapp: "https://wa.me/60197881403",
  github: "https://github.com/ifanshmy",
  cv: "/cv.pdf",
  portrait: "/photos/irfan-portrait-1.jpg",
  og: {
    ground: "#090b0e",
    ink: "#f5f4f0",
    accent: "#c87d4b",
  },
} as const;

export const aboutMe = {
  eyebrow: "About Me",
  heading: "Mechanical precision, hands-on IoT, and visual craft",
  paragraphs: [
    "I'm Irfan Syahmi Bin Norazman, a Year 3 B.Eng. Mechanical Engineering (Hons) student at The National University of Malaysia (UKM) with a CGPA of 3.57 and a latest semester GPA of 3.89.",
    "At UKM's ThingsSentral Cloud project, I work as a Research Assistant designing 3D-printed enclosures in Fusion 360 and programming ESP32 smart energy monitors that stream live power telemetry to the cloud.",
    "Outside the engineering lab, I bring a designer's eye from my background in graphic design and leading media & publicity for UKM Jiwa Za'ba — combining CAD, FEA, embedded systems, and visual storytelling.",
  ],
  highlights: [
    { label: "University", value: "UKM (Year 3)" },
    { label: "Latest GPA", value: "3.89 / 4.00" },
    { label: "CGPA (5 Sem)", value: "3.57" },
    { label: "Internship Window", value: "Jul – Oct 2026" },
  ],
  skills: [
    "AutoCAD",
    "Inventor",
    "Fusion 360",
    "CATIA",
    "ANSYS FEA",
    "ESP32 & C++",
    "ThingsSentral Cloud",
    "Alibaba Cloud",
    "Lightroom & Photoshop",
    "Premiere Pro",
  ],
  secondaryFrames: [
    {
      id: "about-workshop",
      // TODO: drop your workshop / CAD build photo at public/photos/about-workshop.jpg
      alt: "CAD & hardware prototyping frame",
      tag: "Workshop & CAD",
      tone: "warm" as const,
    },
    {
      id: "about-competition",
      // TODO: drop your competition / travel photo at public/photos/about-competition.jpg
      alt: "International competition & travel frame",
      tag: "Competitions",
      tone: "stone" as const,
    },
  ],
} as const;

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Hobbies", href: "/#hobbies" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
] as const;

export const experienceList: ExperienceItem[] = [
  {
    period: "Jun 2024 — Present",
    title: "Research Assistant & Internship — ThingsSentral Cloud",
    organization: "Universiti Kebangsaan Malaysia (UKM)",
    summary:
      "Developed an IoT smart energy monitoring plug with custom 3D-designed enclosures (Fusion 360) and ESP32 C++ firmware streaming live appliance power data to the ThingsSentral cloud.",
  },
  {
    period: "Oct 2023 — Aug 2027",
    title: "B.Eng. Mechanical Engineering (Hons)",
    organization: "The National University of Malaysia (UKM)",
    summary:
      "Year 3 undergraduate (CGPA 3.57 · Latest GPA 3.89). Core coursework in Fluid Mechanics, Thermodynamics, Dynamics, Materials Science, CAD/CAM FEA Analysis, and C++.",
  },
  {
    period: "Oct 2024 — Jul 2025",
    title: "Head of Media & Publicity",
    organization: "UKM Jiwa Za'ba (Wellness Club)",
    summary:
      "Led the media and publicity team, directing visual content creation, social media campaigns, and campus event engagement.",
  },
  {
    period: "May 2023 — Mar 2024",
    title: "Part-Time Graphic Designer",
    organization: "Zamaz.clo",
    summary:
      "Designed custom corporate and team sublimation apparel directly with clients to meet brand and print production standards.",
  },
  {
    period: "Oct 2021 — Jun 2023",
    title: "Physical Science Matriculation (CGPA 3.75)",
    organization: "Kolej Matrikulasi Negeri Sembilan",
    summary:
      "Completed Physical Science foundation covering Physics, Chemistry, Computer Science, and Mathematics; previously worked at Careplus Sdn. Bhd. (manufacturing) and Grab Holdings.",
  },
];

export const achievementsList: AchievementItem[] = [
  {
    year: "Jul 2024",
    badge: "1st Place",
    title: "MIKEF Innovation & Creativity Week (FKAB, UKM)",
    detail:
      "Designed and innovated a 50 kg load lift gearbox validated with Finite Element Analysis (FEA) and optimised gear ratios.",
  },
  {
    year: "Nov 2025",
    badge: "2nd Place",
    title: "UKM 6th Sustainability Challenges 2025",
    detail:
      "Built a functional IoT smart plug integrated with UKM ThingsSentral Cloud to monitor and reduce carbon footprint.",
  },
  {
    year: "Feb 2026",
    badge: "International",
    title: "ICAPS International Competition — Jeonbuk National Univ., Korea",
    detail:
      "Represented UKM in an international engineering innovation competition in Jeonju developing solutions for small vendor businesses.",
  },
  {
    year: "Dec 2025",
    badge: "International",
    title: "IoT & ThingsSentral Cloud Trainer — ITB, Indonesia",
    detail:
      "Delivered hands-on IoT and cloud integration training to students at Institut Teknologi Bandung (ITB).",
  },
  {
    year: "Oct 2025",
    badge: "International",
    title: "China-ASEAN Innovation Quest — Sunway University",
    detail:
      "Competed across SEA teams in IoT, mechanical design, and sustainable business modelling for carbon reduction.",
  },
  {
    year: "Jun 2025",
    badge: "National",
    title: "Robocon Malaysia — Fabrication & Robot Controller",
    detail:
      "Collaborated on mechanical fabrication and real-time robot control for Malaysia's premier national robotics competition.",
  },
];

export const hobbiesList: HobbyItem[] = [
  {
    title: "Photography",
    summary:
      "Stepping away from the desk with a camera to study natural light, quiet streets, and clean architectural framing.",
    tools: "Lightroom · Photoshop",
  },
  {
    title: "Visual Media & Editing",
    summary:
      "Documenting travel and campus events, then cutting and colour-grading footage into calm, rhythm-led edits.",
    tools: "Premiere Pro · Illustrator · Canva",
  },
  {
    title: "3D CAD & Hardware Making",
    summary:
      "Turning mechanical sketches into FEA-tested gearboxes, 3D-printed enclosures, and ESP32 prototypes you can hold.",
    tools: "Fusion 360 · CATIA · Inventor · ANSYS",
  },
  {
    title: "Web & Interactive Motion",
    summary:
      "Building fast, clean web tools and 3D interfaces where clear typography and motion explain how things work.",
    tools: "Next.js · Three.js · FastAPI",
  },
];

export const photoFrames: PhotoFrameItem[] = [
  {
    id: "frame-01",
    src: "/photos/irfan-portrait-1.jpg",
    alt: "Irfan Syahmi portrait",
    aspect: "portrait",
    tone: "warm",
    tag: "Portrait",
  },
  {
    id: "frame-02",
    alt: "Jeonju Korea ICAPS international competition frame",
    aspect: "landscape",
    tone: "stone",
    tag: "Jeonju · ICAPS",
  },
  {
    id: "frame-03",
    alt: "ITB Bandung IoT trainer session frame",
    aspect: "landscape",
    tone: "slate",
    tag: "Bandung · ITB",
  },
  {
    id: "frame-04",
    alt: "Robocon Malaysia fabrication frame",
    aspect: "portrait",
    tone: "sand",
    tag: "Robocon MY",
  },
  {
    id: "frame-05",
    alt: "ThingsSentral smart plug hardware bench frame",
    aspect: "landscape",
    tone: "warm",
    tag: "Hardware Lab",
  },
  {
    id: "frame-06",
    alt: "MIKEF 1st place gearbox prototype frame",
    aspect: "portrait",
    tone: "stone",
    tag: "MIKEF 1st Place",
  },
  {
    id: "frame-07",
    alt: "Street photography & travel light study frame",
    aspect: "landscape",
    tone: "slate",
    tag: "Travel & Lens",
  },
  {
    id: "frame-08",
    alt: "Wide editorial panorama frame",
    aspect: "wide",
    tone: "stone",
    tag: "Moments",
  },
];

export const projects: Project[] = [
  {
    slug: "tradedesk",
    index: "01",
    title: "TradeDesk",
    subtitle: "Private Trading Journal & PDF Statement Engine",
    year: 2026,
    category: "Product",
    role: "Creator & Sole Engineer",
    summary:
      "Drop in a monthly broker PDF from Moomoo, Mplus, or Webull. TradeDesk verifies every figure before touching your ledger, then updates NAV, realised profit, dividends, fees, and win rate.",
    tags: ["FastAPI", "JavaScript", "PDF Parsing", "GitHub Pages"],
    updated: "2026-11-23",
    repoUrl: "https://github.com/ifanshmy/tradedesk",
    liveUrl: "https://ifanshmy.github.io/tradedesk/",
    modelKind: "gyro",
    metrics: [
      { label: "Release", value: "v3.8.1" },
      { label: "Brokers", value: "3" },
      { label: "Stored PDFs", value: "0" },
    ],
    caseStudy: {
      problem: [
        "At the end of every month, active retail investors juggle multiple broker apps, password-protected PDF statements, and fragile spreadsheets that drift out of sync.",
        "Dividends get double-counted, IPO refunds look like trading profit, and a single missed entry breaks net asset value history.",
      ],
      role: [
        "Designed the interface, engineered the FastAPI statement parsing and verification pipeline, and deployed the zero-build-step frontend to GitHub Pages with a Render backend.",
      ],
      process: [
        {
          title: "Verify before committing",
          detail:
            "Built a pre-commit reconciliation stage that diffs extracted trades, fees, and dividends against the current ledger and flags mismatches before saving.",
        },
        {
          title: "Zero-retention PDF handling",
          detail:
            "Supported password-protected broker statements in memory so passwords and raw PDFs are never persisted to disk.",
        },
        {
          title: "Multi-broker parser architecture",
          detail:
            "Normalized statement layouts across Moomoo, Mplus, and Webull into a single deterministic schema for NAV, realised P&L, cash reserve, and allocation.",
        },
      ],
      result: [
        "Shipped v3.8.1 live on GitHub Pages + Render with full reconciliation across 3 broker formats and zero stored statement files.",
      ],
      builtWith: [
        "FastAPI (Python)",
        "Vanilla JS / HTML / CSS",
        "PDF statement parsers (Moomoo, Mplus, Webull)",
        "GitHub Pages & Render",
      ],
      specs: [
        ["Current Version", "v3.8.1"],
        ["Supported Brokers", "Moomoo · Mplus · Webull"],
        ["Backend", "Python FastAPI on Render"],
        ["Frontend", "Static SPA on GitHub Pages"],
        ["Privacy Model", "In-memory PDF parsing, 0 files stored"],
      ],
    },
  },
  {
    slug: "fuzzy-steering-fis",
    index: "02",
    title: "Fuzzy Steering FIS",
    subtitle: "Autonomous Vehicle Mamdani Control & 3D Simulation",
    year: 2026,
    category: "AI & Control",
    role: "Control Systems & 3D Sim Developer",
    summary:
      "Mamdani Fuzzy Inference System for autonomous obstacle-avoidance steering built for KKMM4843 at UKM, paired with an interactive FIS dashboard and a real-time 3D Kuala Lumpur driving simulation.",
    tags: ["Mamdani FIS", "3D Simulation", "Python", "NumPy"],
    updated: "2026-12-11",
    repoUrl: "https://github.com/ifanshmy/fuzzy-assignment-tesla",
    modelKind: "steering",
    metrics: [
      { label: "Benchmark", value: "25.6°" },
      { label: "Speed Range", value: "120 km/h" },
      { label: "Steer Range", value: "0–45°" },
    ],
    caseStudy: {
      problem: [
        "Autonomous steering near sudden urban obstacles cannot rely on brittle threshold switches — hard rules produce jerky wheel inputs that destabilise a vehicle at highway speeds.",
        "For KKMM4843 at UKM, the goal was to build an explainable fuzzy controller that maps obstacle distance and speed into smooth steering angles and proves every stage mathematically.",
      ],
      role: [
        "Formulated the Mamdani rule base and membership functions in Python, verified the analytical defuzzification, built the interactive report dashboard, and coded the standalone 3D driving simulation.",
      ],
      process: [
        {
          title: "Two-input Mamdani architecture",
          detail:
            "Defined linguistic sets for obstacle distance (0–50 m) and vehicle speed (0–120 km/h) using min-AND conjunction, clip implication, and max aggregation.",
        },
        {
          title: "Centre of Gravity defuzzification",
          detail:
            "Computed crisp steering angles (0–45°) via centroid integration; verified 12 m at 70 km/h producing an exact 25.6° steer command.",
        },
        {
          title: "Live 3D driving verification",
          detail:
            "Built a single-file 3D Kuala Lumpur street environment where the vehicle runs the live FIS loop to steer around oncoming obstacles.",
        },
      ],
      result: [
        "Delivered a complete three-part engineering package: Python verification script, interactive web report dashboard, and real-time 3D driving simulator.",
      ],
      builtWith: [
        "Python (NumPy, Matplotlib)",
        "Mamdani FIS & CoG Defuzzification",
        "Interactive Web Dashboard & Live Charts",
        "Standalone 3D HTML5 Driving Simulation",
      ],
      specs: [
        ["Course", "KKMM4843 AI in Manufacturing (UKM)"],
        ["Input 1", "Obstacle Distance (0 to 50 m)"],
        ["Input 2", "Vehicle Speed (0 to 120 km/h)"],
        ["Output", "Steering Angle (0 to 45°)"],
        ["Benchmark Case", "12 m @ 70 km/h → 25.6°"],
      ],
    },
  },
  {
    slug: "mudo-smart-plug",
    index: "03",
    title: "Mudo Smart Plug",
    subtitle: "ESP32 AC Power Metrology, LVGL Display & ThingsSentral Cloud",
    year: 2026,
    category: "Hardware & IoT",
    role: "Research Assistant & Firmware Engineer",
    summary:
      "Custom ESP32 smart power outlet built on PlatformIO combining PZEM-004T v3.0 AC energy sensing, Fusion 360 enclosure design, LVGL display, ThingsSentral cloud telemetry, and wireless OTA updates.",
    tags: ["ESP32", "C++17", "ThingsSentral", "Fusion 360", "LVGL"],
    updated: "2026-08-22",
    repoUrl: "https://github.com/ifanshmy/Mudo-Smart-Plug",
    modelKind: "smartplug",
    metrics: [
      { label: "Award", value: "2nd Place" },
      { label: "Metrology", value: "PZEM-004T" },
      { label: "Updates", value: "Wi-Fi OTA" },
    ],
    caseStudy: {
      problem: [
        "Off-the-shelf smart plugs lock energy readings inside proprietary cloud apps and rarely provide real-time local diagnostics or hackable firmware for sustainability research.",
      ],
      role: [
        "Designed the 3D enclosure and component layout in Fusion 360, architected the PlatformIO C++17 firmware, integrated PZEM-004T v3.0 and DHT sensors, configured the LVGL display, and connected real-time telemetry to ThingsSentral Cloud.",
      ],
      process: [
        {
          title: "Accurate AC metrology via PZEM-004T v3.0",
          detail:
            "Interfaced the ESP32 with the PZEM-004T v3.0 module to sample live voltage, current, active power, and cumulative energy cleanly.",
        },
        {
          title: "On-device LVGL interface & ThingsSentral cloud",
          detail:
            "Paired a 16-bit local LVGL status display with real-time cloud logging to ThingsSentral so appliances can be monitored and controlled remotely.",
        },
        {
          title: "Field-ready WiFiManager & OTA",
          detail:
            "Added captive-portal Wi-Fi provisioning and authenticated ESP-OTA flashing so firmware updates deploy wirelessly without opening the enclosure.",
        },
      ],
      result: [
        "Won 2nd Place at the UKM 6th Sustainability Challenges 2025 and served as the live teaching platform during the ITB Bandung IoT training.",
      ],
      builtWith: [
        "ESP32 (espressif32 / Arduino framework)",
        "PlatformIO & GNU C++17",
        "Fusion 360 3D Enclosure",
        "PZEM-004T v3.0 & ThingsSentral Cloud",
        "LVGL, WiFiManager & ArduinoOTA",
      ],
      specs: [
        ["Controller", "ESP32 DevKit (Dual-Core 240 MHz)"],
        ["Power Sensor", "PZEM-004T v3.0 (V, A, W, kWh)"],
        ["Cloud Platform", "UKM ThingsSentral Cloud"],
        ["Display Stack", "LVGL 16-bit + Adafruit GFX"],
        ["Recognition", "2nd Place — UKM 6th Sustainability Challenges 2025"],
      ],
    },
  },
  {
    slug: "cnc-failure-dashboard",
    index: "04",
    title: "CNC Failure Predictor",
    subtitle: "Supervised Learning Predictive Maintenance Dashboard",
    year: 2026,
    category: "Industrial ML",
    role: "ML & Interface Engineer",
    summary:
      "Interactive diagnostic dashboard for CNC machine failure prediction built with supervised learning for KKMM4843, evolved across three versioned iterations (v1.0 to v1.2) for shop-floor clarity.",
    tags: ["Supervised ML", "Predictive Maintenance", "JavaScript"],
    updated: "2026-11-22",
    repoUrl: "https://github.com/ifanshmy/cnc-failure-dashboard",
    modelKind: "cnc",
    metrics: [
      { label: "Iterations", value: "v1.0 → v1.2" },
      { label: "Domain", value: "CNC ML" },
      { label: "Format", value: "Interactive" },
    ],
    caseStudy: {
      problem: [
        "Unplanned CNC spindle, torque, or thermal failures halt production lines and scrap stock. Machine learning models only help machinists when risk scores and contributing parameters are immediately readable.",
      ],
      role: [
        "Built and iterated the supervised-learning CNC failure prediction dashboard across v1.0, v1.1, and v1.2, turning model predictions into an interactive diagnostic view.",
      ],
      process: [
        {
          title: "Operator-first telemetry layout",
          detail:
            "Structured spindle speed, torque, tool wear, and temperature inputs so operators can sweep parameters and inspect predicted failure probability immediately.",
        },
        {
          title: "Versioned refinement (v1.0 → v1.2)",
          detail:
            "Preserved each iteration in versioned directories while sharpening visual hierarchy, threshold readability, and failure-mode feedback.",
        },
      ],
      result: [
        "Shipped a zero-dependency interactive ML dashboard for KKMM4843 Assignment 1 demonstrating supervised failure prediction in manufacturing.",
      ],
      builtWith: [
        "Supervised Learning Classification",
        "Interactive HTML / CSS / JavaScript",
        "Manufacturing Sensor Telemetry UI",
      ],
      specs: [
        ["Course", "KKMM4843 AI in Manufacturing (UKM)"],
        ["Approach", "Supervised Learning Failure Prediction"],
        ["Releases", "v1.0 · v1.1 · v1.2"],
        ["Format", "Browser-native Interactive Dashboard"],
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

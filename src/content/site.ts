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
  detail: string;
};

export type HobbyItem = {
  title: string;
  summary: string;
  tools: string;
};

export type PhotoFrameItem = {
  id: string;
  src?: string; // TODO: add your photo path e.g. "/photos/frame-01.webp"
  alt: string;
  aspect: "portrait" | "landscape" | "wide";
  tone: "warm" | "stone" | "slate" | "sand";
  tag: string;
};

export const site = {
  name: "Irfan Syahmi",
  role: "Mechanical & Software Engineer",
  positioning:
    "Mechanical & Manufacturing Engineering student at UKM building hardware, embedded systems, and calm, well-crafted web software.",
  subPositioning:
    "I design physical parts in CATIA and Fusion 360, test them with simulation and CFD, wire ESP32 electronics, and build interfaces where clear typography and honest numbers do the talking.",
  location: "Bangi & Kuala Lumpur, Malaysia",
  availability: "Available for engineering internships & product collaborations",
  url: "https://ifanshmy.github.io/Irfans-portfolio",
  email: "irfannorazaman@gmail.com",
  github: "https://github.com/ifanshmy",
  socials: [
    { label: "GitHub", href: "https://github.com/ifanshmy" },
    { label: "Email", href: "mailto:irfannorazaman@gmail.com" },
  ],
  og: {
    ground: "#f8f7f4",
    ink: "#141518",
    accent: "#96613b",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Hobbies", href: "/#hobbies" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
] as const;

export const experienceList: ExperienceItem[] = [
  {
    period: "2023 — Present",
    title: "B.Eng. Mechanical & Manufacturing Engineering",
    organization: "Universiti Kebangsaan Malaysia (UKM)",
    summary:
      "Focusing on CAD/CAM assemblies, CFD analysis, embedded electronics, and AI in manufacturing including Mamdani fuzzy control and predictive maintenance.",
  },
  {
    period: "2025 — Present",
    title: "Creator & Full-Stack Engineer — TradeDesk",
    organization: "Independent Product",
    summary:
      "Architected and shipped v3.8.1 of a private trading journal with a FastAPI statement reconciliation engine supporting Moomoo, Mplus, and Webull PDFs.",
  },
  {
    period: "2025 — 2026",
    title: "Embedded Firmware & Web Developer",
    organization: "Personal & Client Builds",
    summary:
      "Built ESP32 smart power metrology firmware with LVGL displays and OTA updates, alongside custom static Next.js portfolios with smooth motion.",
  },
];

export const achievementsList: AchievementItem[] = [
  {
    year: "2026",
    title: "TradeDesk v3.8.1 Live Release",
    detail: "Production deployment on GitHub Pages + Render with zero-retention multi-broker PDF verification.",
  },
  {
    year: "2026",
    title: "KKMM4843 Autonomous Fuzzy Steering & 3D Sim",
    detail: "Verified 25.6° CoG steering benchmark paired with a browser-native 3D Kuala Lumpur driving simulation.",
  },
  {
    year: "2026",
    title: "ESP32 Smart Plug with PZEM-004T & OTA",
    detail: "Complete C++17 PlatformIO firmware combining AC energy sensing, LVGL graphics, and wireless flashing.",
  },
  {
    year: "2026",
    title: "CNC Failure Prediction Dashboard (v1.0 → v1.2)",
    detail: "Three iterative releases translating supervised machine-learning diagnostics into an operator-ready view.",
  },
];

export const hobbiesList: HobbyItem[] = [
  {
    title: "Photography",
    summary:
      "Stepping away from the desk with a camera to study natural light, quiet streets, and clean architectural framing.",
    tools: "Lightroom Classic · Photoshop",
  },
  {
    title: "Travel & Visual Editing",
    summary:
      "Documenting places and journeys, then cutting and colour-grading the footage into calm, rhythm-led short edits.",
    tools: "DaVinci Resolve · Illustrator",
  },
  {
    title: "3D Printing & Hardware Making",
    summary:
      "Turning sketches into physical enclosures, brackets, and ESP32 prototypes you can actually hold and test on a bench.",
    tools: "Fusion 360 · CATIA · 3D Printing",
  },
  {
    title: "Interface & Motion Craft",
    summary:
      "Exploring typography, spacing, and tactile micro-interactions that make everyday software feel effortless.",
    tools: "Next.js · Three.js · Motion",
  },
];

export const photoFrames: PhotoFrameItem[] = [
  {
    id: "frame-01",
    alt: "Portrait & light study frame",
    aspect: "portrait",
    tone: "warm",
    tag: "Portrait",
  },
  {
    id: "frame-02",
    alt: "Travel & architecture frame",
    aspect: "landscape",
    tone: "stone",
    tag: "Travel",
  },
  {
    id: "frame-03",
    alt: "Workshop & hardware build frame",
    aspect: "landscape",
    tone: "slate",
    tag: "Workshop",
  },
  {
    id: "frame-04",
    alt: "Street photography frame",
    aspect: "portrait",
    tone: "sand",
    tag: "Street",
  },
  {
    id: "frame-05",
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
    subtitle: "ESP32 AC Power Metrology, LVGL Display & OTA Firmware",
    year: 2026,
    category: "Hardware",
    role: "Firmware & Hardware Engineer",
    summary:
      "Custom ESP32 smart power outlet built on PlatformIO combining PZEM-004T v3.0 AC energy sensing, ambient DHT monitoring, an onboard LVGL graphical display, WiFiManager, and wireless OTA updates.",
    tags: ["ESP32", "C++17", "PlatformIO", "LVGL", "ESP-OTA"],
    updated: "2026-08-22",
    repoUrl: "https://github.com/ifanshmy/Mudo-Smart-Plug",
    modelKind: "smartplug",
    metrics: [
      { label: "MCU", value: "ESP32" },
      { label: "Metrology", value: "PZEM-004T" },
      { label: "Updates", value: "Wi-Fi OTA" },
    ],
    caseStudy: {
      problem: [
        "Off-the-shelf smart plugs lock energy readings inside proprietary cloud apps and rarely provide real-time local diagnostics or hackable firmware for engineering benches.",
      ],
      role: [
        "Architected the PlatformIO C++17 firmware, integrated the PZEM-004T v3.0 and DHT sensors, configured the LVGL embedded display stack, and implemented wireless ESP-OTA deployment.",
      ],
      process: [
        {
          title: "Accurate AC metrology via PZEM-004T v3.0",
          detail:
            "Interfaced the ESP32 with the PZEM-004T v3.0 module to sample live voltage, current, active power, and cumulative energy cleanly.",
        },
        {
          title: "On-device LVGL interface",
          detail:
            "Enabled 16-bit colour depth and crisp typography in LVGL so load telemetry and thermal status remain legible directly on the enclosure.",
        },
        {
          title: "Field-ready WiFiManager & OTA",
          detail:
            "Added captive-portal Wi-Fi provisioning and authenticated ESP-OTA flashing so firmware updates deploy wirelessly without opening the enclosure.",
        },
      ],
      result: [
        "Produced a self-contained embedded smart plug firmware stack with local display telemetry, environmental sensing, and zero-cable OTA maintenance.",
      ],
      builtWith: [
        "ESP32 (espressif32 / Arduino framework)",
        "PlatformIO & GNU C++17",
        "PZEM-004T v3.0 & Adafruit DHT",
        "LVGL & Adafruit GFX",
        "WiFiManager & ArduinoOTA",
      ],
      specs: [
        ["Controller", "ESP32 DevKit (Dual-Core 240 MHz)"],
        ["Power Sensor", "PZEM-004T v3.0 (V, A, W, kWh)"],
        ["Environment", "DHT Temperature & Humidity"],
        ["Display Stack", "LVGL 16-bit + Adafruit GFX"],
        ["Provisioning", "WiFiManager + Authenticated ESP-OTA"],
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

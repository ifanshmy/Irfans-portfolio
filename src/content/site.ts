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

export const site = {
  name: "Irfan Syahmi",
  monogram: "IS",
  role: "Mechanical & Software Engineer",
  positioning:
    "Mechanical & Manufacturing Engineering student at UKM turning CAD, embedded electronics, and software into systems you can hold and run.",
  subPositioning:
    "I design physical parts in CATIA and Fusion 360, test them with CFD and simulation, wire ESP32 hardware, and ship interfaces with clear typography and honest numbers.",
  location: "Bangi / Kuala Lumpur, Malaysia",
  coordinates: "2.9225° N, 101.7774° E",
  availability: "Open for 2026–2027 engineering & product collaborations",
  url: "https://ifanshmy.github.io/Irfans-portfolio",
  email: "irfannorazaman@gmail.com",
  whatsapp: "https://wa.me/60197881403",
  github: "https://github.com/ifanshmy",
  cv: "/cv.pdf", // TODO: place your exported CV at public/cv.pdf
  socials: [
    { label: "GitHub", href: "https://github.com/ifanshmy" },
    { label: "Email", href: "mailto:irfannorazaman@gmail.com" },
    { label: "WhatsApp", href: "https://wa.me/60197881403" },
  ],
  og: {
    ground: "#090b0e",
    ink: "#f5f6f8",
    accent: "#c87d4b",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Disciplines", href: "/#disciplines" },
  { label: "Approach", href: "/#approach" },
  { label: "Contact", href: "/#contact" },
] as const;

export const stats = [
  { value: "05", label: "Public Engineering & Web Systems", note: "Shipped on GitHub" },
  { value: "v3.8", label: "TradeDesk Production Release", note: "3 broker parsers verified" },
  { value: "25.6°", label: "Fuzzy FIS Steer Benchmark", note: "12 m @ 70 km/h test case" },
  { value: "04", label: "Core Disciplines", note: "CAD · Embedded · ML · Web" },
] as const;

export const disciplines = [
  {
    code: "01",
    title: "Mechanical & CAD",
    summary:
      "Parametric part design, assemblies, and aerodynamic or thermal validation before a single gram of filament or stock is cut.",
    tools: ["CATIA", "Fusion 360", "Autodesk Inventor", "ANSYS", "CFD", "3D Printing"],
  },
  {
    code: "02",
    title: "Embedded & IoT",
    summary:
      "Microcontroller firmware, AC power metrology, sensor fusion, onboard LVGL displays, and over-the-air updates built for daily reliability.",
    tools: ["ESP32", "Arduino", "PlatformIO", "C / C++", "PZEM-004T", "LVGL", "ESP-OTA"],
  },
  {
    code: "03",
    title: "AI in Manufacturing",
    summary:
      "Explainable fuzzy control systems and supervised failure prediction dashboards engineered for industrial diagnostics and autonomous motion.",
    tools: ["Python", "Mamdani FIS", "Supervised ML", "NumPy", "Matplotlib", "Telemetry UI"],
  },
  {
    code: "04",
    title: "Interactive Web & 3D",
    summary:
      "Fast, typographically sharp web applications and interactive Three.js interfaces where motion explains state instead of decorating it.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "FastAPI", "PostgreSQL"],
  },
] as const;

export const principles = [
  {
    index: "01",
    title: "Design first.",
    body: "Every system starts on paper and in layout — clear hierarchy, restrained palette, honest telemetry, and motion with physical weight.",
  },
  {
    index: "02",
    title: "Build end to end.",
    body: "From FastAPI parsers, ESP32 sensor loops, and CAD tolerances all the way to the final interactive hover state and deployment pipeline.",
  },
  {
    index: "03",
    title: "Ship, then sharpen.",
    body: "Version by version from real feedback — TradeDesk reached v3.8.1 and the CNC failure dashboard iterated through v1.2 by fixing real edge cases.",
  },
] as const;

export const projects: Project[] = [
  {
    slug: "tradedesk",
    index: "01",
    title: "TradeDesk",
    subtitle: "Private Trading Journal & Verified PDF Statement Engine",
    year: 2026,
    category: "Full-Stack Product",
    role: "Creator & Sole Engineer",
    summary:
      "Drop in a monthly broker PDF from Moomoo, Mplus, or Webull. TradeDesk verifies the maths before it touches your ledger, then updates NAV, realised profit, dividends, fees, and win rate.",
    tags: ["FastAPI", "JavaScript", "PDF Parsing", "GitHub Pages", "Render"],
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
        "Dividends get double-counted, IPO refunds look like trading profit, and a single missed entry breaks net asset value history. Existing tools either demand cloud brokerage credentials or require manual CSV cleanup.",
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
        {
          title: "Iterative hardening to v3.8.1",
          detail:
            "Refined edge-case accounting for corporate actions, currency fees, and dark/light dashboard clarity across consecutive production releases.",
        },
      ],
      result: [
        "Shipped v3.8.1 live on GitHub Pages + Render with full reconciliation across 3 Malaysian/regional broker formats and zero stored statement files.",
      ],
      builtWith: [
        "FastAPI (Python)",
        "Vanilla JS / HTML / CSS (zero build step)",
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
    subtitle: "Autonomous Vehicle Mamdani Control & 3D Street Simulation",
    year: 2026,
    category: "AI in Manufacturing",
    role: "Control Systems & 3D Sim Developer",
    summary:
      "Mamdani Fuzzy Inference System for autonomous obstacle-avoidance steering built for KKMM4843 at UKM, paired with an interactive FIS dashboard and a real-time 3D Kuala Lumpur driving simulation.",
    tags: ["Mamdani FIS", "Three.js / 3D Sim", "Python", "NumPy", "KKMM4843"],
    updated: "2026-12-11",
    repoUrl: "https://github.com/ifanshmy/fuzzy-assignment-tesla",
    modelKind: "steering",
    metrics: [
      { label: "Worked Output", value: "25.6°" },
      { label: "Speed Envelope", value: "120 km/h" },
      { label: "Steer Range", value: "0–45°" },
    ],
    caseStudy: {
      problem: [
        "Autonomous steering near sudden urban obstacles cannot rely on brittle threshold switches — hard rules produce jerky wheel inputs that destabilise a vehicle at highway speeds.",
        "For KKMM4843 (Artificial Intelligence in Manufacturing), the goal was to design an explainable fuzzy controller that maps obstacle distance and speed into smooth, safe steering angles and proves every stage mathematically.",
      ],
      role: [
        "Formulated the Mamdani rule base and membership functions in Python, verified the analytical defuzzification, built the interactive report dashboard, and coded the standalone 3D Kuala Lumpur street simulation.",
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
            "Computed crisp steering angles (0–45°) via centroid integration; verified the worked benchmark of 12 m at 70 km/h producing an exact 25.6° steer command.",
        },
        {
          title: "Live 3D driving verification",
          detail:
            "Built fuzzy-driving-sim.html — a single-file 3D Kuala Lumpur street environment where the autonomous vehicle runs the live FIS loop to steer around oncoming obstacles.",
        },
        {
          title: "Interactive inspection dashboard",
          detail:
            "Paired the 3D simulation with live charts showing fuzzification, rule firing strength, aggregated output surface, and defuzzified centroid in real time.",
        },
      ],
      result: [
        "Delivered a complete three-part engineering package: Python verification script (fis_steering.py), interactive web report dashboard, and real-time 3D driving simulator.",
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
        ["Inference", "Mamdani (min AND · clip · max · CoG)"],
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
    category: "Embedded Hardware",
    role: "Firmware & Hardware Engineer",
    summary:
      "Custom ESP32 smart power outlet built on PlatformIO combining PZEM-004T v3.0 AC energy sensing, ambient DHT monitoring, an onboard LVGL graphical display, WiFiManager provisioning, and wireless OTA updates.",
    tags: ["ESP32", "C++17", "PlatformIO", "PZEM-004T", "LVGL", "ESP-OTA"],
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
        "Off-the-shelf smart plugs lock energy readings inside proprietary cloud apps and rarely provide real-time local diagnostics or hackable firmware for engineering benches and home labs.",
      ],
      role: [
        "Architected the PlatformIO C++17 firmware, integrated the PZEM-004T v3.0 and DHT sensor libraries, configured the LVGL embedded display stack, and implemented wireless ESP-OTA deployment.",
      ],
      process: [
        {
          title: "Accurate AC metrology via PZEM-004T v3.0",
          detail:
            "Interfaced the ESP32 with the PZEM-004T v3.0 module to sample live voltage, current, active power, and cumulative energy without crude ADC approximations.",
        },
        {
          title: "On-device LVGL interface",
          detail:
            "Enabled 16-bit colour depth and multi-scale Montserrat typography in LVGL so load telemetry and thermal status remain legible directly on the enclosure.",
        },
        {
          title: "Field-ready WiFiManager & OTA",
          detail:
            "Added captive-portal Wi-Fi provisioning and authenticated ESP-OTA flashing so firmware updates deploy over the local network without opening the mains enclosure.",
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
    tags: ["Supervised ML", "Predictive Maintenance", "HTML / JS", "KKMM4843"],
    updated: "2026-11-22",
    repoUrl: "https://github.com/ifanshmy/cnc-failure-dashboard",
    modelKind: "cnc",
    metrics: [
      { label: "Iterations", value: "v1.0 → v1.2" },
      { label: "Domain", value: "CNC ML" },
      { label: "Mode", value: "Interactive" },
    ],
    caseStudy: {
      problem: [
        "Unplanned CNC spindle, torque, or thermal failures halt production lines and scrap high-value stock. Machine learning models only help machinists when risk scores and contributing sensor parameters are immediately readable.",
      ],
      role: [
        "Built and iterated the supervised-learning CNC failure prediction dashboard across v1.0, v1.1, and v1.2, turning model predictions into an interactive operator diagnostic view.",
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

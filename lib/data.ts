export type Media = {
  src: string;
  alt: string;
  video?: boolean;
  poster?: string;
};

export type Project = {
  name: string;
  kind: string;
  cat: "research" | "hardware" | "software";
  status?: { label: string; tone?: "live" | "wip" };
  body: string;
  stack: string[];
  href?: string;
  featured?: boolean;
  media?: Media[];
};

export const projects: Project[] = [
  {
    name: "Diamond heat spreader model",
    kind: "Research · Thermal",
    cat: "research",
    status: { label: "Presented at SNCURS", tone: "live" },
    featured: true,
    body: "A finite difference model of diamond in copper heat spreaders, written for a self-directed study at Kara Labs. I checked the solver against an exact solution before running it, then presented the work at SNCURS.",
    stack: ["Finite difference", "Thermal modeling", "Verification"],
  },
  {
    name: "Low-cost 3D ultrasound imager",
    kind: "Research · Biomedical",
    cat: "research",
    status: { label: "Funded", tone: "wip" },
    featured: true,
    body: "A 3D ultrasound imager built to cost far less than clinical systems, funded by NCSSM's Bowman-Brockman Endowment. The CAD and literature review are done, and the head of a Duke ultrasound lab reviewed the approach and formulas on a call.",
    stack: ["Ultrasound", "CAD", "Literature review"],
  },
  {
    name: "CV Soldering Gantry",
    kind: "Hardware · Robotics",
    cat: "hardware",
    status: { label: "Built" },
    featured: true,
    body: "A gantry solders PCB pins on its own. OpenCV finds each pin and a planar homography maps camera pixels to board coordinates. I validated it with commanded-move tests and 30 end-to-end runs, which averaged 1.2 mm of error against a 2.5 mm target. Swapping fishing line for GT2 belts cut fast-move error from 16 mm to 1.1 mm.",
    stack: ["OpenCV", "Python", "Homography", "Validation"],
    media: [
      { src: "/projects/gantry-aluminum.webp", alt: "Aluminum extrusion gantry with a soldering iron on the carriage" },
      { src: "/projects/gantry-aluminum-cad.webp", alt: "Onshape CAD of the aluminum extrusion gantry" },
      { src: "/projects/gantry-wood.webp", alt: "First version: wooden gantry with an Arduino, stepper drivers, and a solder spool" },
      { src: "/projects/gantry-sketch.webp", alt: "Whiteboard design sketch of the gantry, carriage, and bed plate" },
    ],
  },
  {
    name: "Tremora",
    kind: "Hardware · Startup",
    cat: "hardware",
    status: { label: "Wound down 2026" },
    body: "A wrist-worn device tracked Parkinson's tremors with gyroscopes and accelerometers and logged each session to SD for review. I designed the PCB in KiCad and the Onshape enclosure, and wrote about half the firmware. The team won its round at Atlanta Startup Village and wound down in fall 2026.",
    stack: ["KiCad", "IMU fusion", "Embedded C", "Onshape", "SD logging"],
    media: [
      { src: "/projects/tremora-board-panel.webp", alt: "Tremora board fresh from fab, still in its panel" },
      { src: "/projects/tremora-layout.webp", alt: "Tremora PCB layout in KiCad with the ESP32-WROOM-32, USB, and SD card footprints" },
    ],
  },
  {
    name: "Truss Inspection Bot",
    kind: "Hardware · Robotics",
    cat: "hardware",
    status: { label: "Built" },
    body: "An ESP32 robot climbs steel warehouse trusses on magnetic mecanum wheels and carries a thermal sensor to flag hot spots.",
    stack: ["ESP32", "Mecanum drive", "Thermal sensing"],
    media: [
      { src: "/projects/truss-bot.webp", alt: "Magnetic mecanum robot holding onto a steel fridge door, with an ESP32 joystick controller in hand" },
    ],
  },
  {
    name: "FTC Robot",
    kind: "Hardware · Competition",
    cat: "hardware",
    status: { label: "Impact Award" },
    body: "CAD and build co-lead. I designed the spindexer and outtake from first sketch through competition assembly, with a drivetrain tuned for torque under match stress.",
    stack: ["Onshape", "Drivetrain", "FTC"],
    media: [{ src: "/projects/ftc-robot.webp", alt: "FTC competition robot with belt-driven intake rollers and mecanum drivetrain" }],
  },
  {
    name: "Adder-Subtractor",
    kind: "Hardware · Digital Logic",
    cat: "hardware",
    status: { label: "Built" },
    body: "A signed adder-subtractor wired by hand from 74LS logic chips, with no microcontroller on the board. Two numbers come in on DIP switches, the circuit adds or subtracts them in two's complement, and 74LS47 decoders drive seven-segment displays, which show negative results with a minus sign.",
    stack: ["74LS logic", "Two's complement", "BCD decoding"],
    media: [
      { src: "/projects/adder-subtractor-neg06.webp", alt: "Breadboarded 74LS adder-subtractor showing -06 on seven-segment displays" },
      { src: "/projects/adder-subtractor-04.webp", alt: "Same circuit showing 04, with the 74LS47 datasheet beside it" },
    ],
  },
  {
    name: "Mamba Maze",
    kind: "Hardware · Game",
    cat: "hardware",
    status: { label: "Built" },
    body: "A physical maze game modeled on Snake, built on an ESP32 with IR sensing and an OLED readout.",
    stack: ["ESP32", "IR sensors", "OLED"],
    media: [{ src: "/projects/mamba-maze.webp", alt: "3D-printed Mamba Maze parts with IR sensor modules, an ESP32, and stepper motors on the workbench" }],
  },
  {
    name: "Combat Robot",
    kind: "Hardware · CAD",
    cat: "hardware",
    status: { label: "Design", tone: "wip" },
    body: "A two-wheel combat robot built around a belt-driven horizontal spinner, with the battery and speed controllers packed inside the chassis. Designed in full CAD and not built yet.",
    stack: ["CAD", "Belt drive", "Weapon design"],
    media: [{ src: "/projects/combat-robot-cad.webp", alt: "CAD assembly of a two-wheel combat robot with a horizontal spinner blade driven by a belt" }],
  },
  {
    name: "Oreo",
    kind: "Hardware · Robotics",
    cat: "hardware",
    status: { label: "In progress", tone: "wip" },
    body: "A personal AI companion quadruped on the Sesame platform, running a local LLM (Qwen 2.5 3B via Ollama) with voice interaction as the core loop.",
    stack: ["Sesame", "Ollama", "Voice AI"],
  },
  {
    name: "Provide NC",
    kind: "Software · Civic",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "A statewide food access tool mapping benefit locations across North Carolina so families find resources near them without digging through agency sites. Won the Congressional App Challenge for North Carolina's 12th District.",
    stack: ["Maps", "Public data"],
    href: "https://provide-nc.org/",
    media: [
      { src: "/projects/provide-nc-dashboard.webp", alt: "Provide food access dashboard with resource filters and a map of North Carolina" },
      { src: "/projects/provide-nc.webp", alt: "Provide landing page" },
    ],
  },
  {
    name: "CTSO Center",
    kind: "Software · Education",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "AI roleplay prep for DECA and FBLA competitors, built on the Claude API.",
    stack: ["Claude API", "Next.js"],
    href: "https://ctso-center.vercel.app",
    media: [
      { src: "/projects/ctso-center-scenarios.webp", alt: "CTSO Center scenario library of DECA roleplays grouped by category" },
      { src: "/projects/ctso-center.webp", alt: "CTSO Center landing page" },
    ],
  },
  {
    name: "BioWire",
    kind: "Software · Health",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "A daily biomedical intelligence brief, so the day's research and industry news lands in one calm read.",
    stack: ["Web", "Daily digest"],
    href: "https://biowire.app",

    media: [{ src: "/projects/biowire.webp", alt: "BioWire daily brief front page with the latest edition's top stories" }],
  },
  {
    name: "Beat Roulette",
    kind: "Software · Game",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "A multiplayer music game where friends guess songs against each other in real time, with synced lyrics. Built with a team for the Audiotool LetsBuild hackathon.",
    stack: ["Next.js", "PartyKit", "Supabase"],
    href: "https://beatroulette.app",

    media: [{ src: "/projects/beat-roulette.webp", alt: "Beat Roulette home screen with game modes and the spin wheel" }],
  },
  {
    name: "Boil the Ocean",
    kind: "Software · Game",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "Say corporate jargon into your mic and rack up points while an AI roasts you for it. Whisper transcribes, Grok does the roasting.",
    stack: ["Whisper", "Grok", "Web Audio"],
    href: "https://boiltheocean.vercel.app",
    media: [
      { src: "/projects/boil-the-ocean-game.webp", alt: "Boil the Ocean game screen with a VC Partner role card, buzzwords, and a scenario to pitch" },
      { src: "/projects/boil-the-ocean.webp", alt: "Boil the Ocean landing page" },
    ],
  },
  {
    name: "Jargonaut",
    kind: "Software · Legal",
    cat: "software",
    status: { label: "Hackathon" },
    body: "A legal document analyzer translates dense contract language into plain English. Built at STEMINATE Hacks 2026 and deployed to Vercel.",
    stack: ["Next.js", "LLM analysis"],
    href: "https://jargonaut-sand.vercel.app",
    media: [
      { src: "/projects/jargonaut-redline.webp", alt: "Jargonaut redline view of a sample lease with flagged clauses, California statute citations, and an 8 of 10 risk score" },
      { src: "/projects/jargonaut.webp", alt: "Jargonaut landing page" },
    ],
  },
  {
    name: "Renoq",
    kind: "Software · iOS",
    cat: "software",
    status: { label: "Built" },
    body: "Native iOS voice capture. Speak once and it routes the note to your calendar or notes by reading the time words in what you said.",
    stack: ["Swift", "SpeechAnalyzer", "EventKit", "Foundation Models"],
    media: [{ src: "/projects/renoq.webp", alt: "Renoq recording and notes screens, rendered from the app's SwiftUI source" }],
  },
  {
    name: "World Cup Picks",
    kind: "Software · Sports",
    cat: "software",
    status: { label: "Live", tone: "live" },
    body: "A soccer prediction app where friends make picks and compete on a live leaderboard.",
    stack: ["Next.js", "Supabase", "Vercel"],
    href: "https://worldcup-picks-five.vercel.app",
    media: [
      { src: "/projects/worldcup-picks-teams.webp", alt: "World Cup Picks team draft screen with tiered multipliers and three teams picked, shown with sample data" },
      { src: "/projects/worldcup-picks.webp", alt: "World Cup Picks sign-in page" },
    ],
  },
];

export const experience = [
  {
    date: "Jul 2026 to present",
    role: "Research & GTM Intern",
    org: "Kara Labs (YC S26)",
    body: "Startup building CVD diamond for chip thermal management. In a self-directed study I wrote a finite difference model of diamond in copper heat spreaders and presented it at SNCURS. I also run outreach to hardware engineers at technology and defense companies, with 300 cold emails sent.",
    tags: ["Diamond", "Thermal", "Modeling", "YC S26"],
  },
  {
    date: "2026 to 2027",
    role: "Scientific Editor",
    org: "Broad Street Scientific",
    body: "Editor for the engineering section of NCSSM's student research journal.",
    tags: ["Editing", "Engineering"],
  },
  {
    date: "Jun to Jul 2026",
    role: "Engineering Intern",
    org: "Advanced Weapons Systems, Inc.",
    body: "Summer internship.",
    tags: [] as string[],
  },
  {
    date: "2026",
    role: "Co-Founder & COO",
    org: "Tremora",
    body: "Student-led startup building a wrist-worn Parkinson's tremor tracker. I designed the PCB and CAD and wrote about half the firmware. The team won its round at Atlanta Startup Village, received $10,000 in funding, and wound down in fall 2026.",
    tags: ["KiCad", "Onshape", "Embedded", "Startup"],
  },
  {
    date: "2025 to 2026",
    role: "CAD & Build Co-Lead",
    org: "FTC Robotics Team",
    body: "Designed the spindexer and outtake from first sketch through competition assembly. Our team received the Impact Award.",
    tags: ["Onshape", "Mechanical", "FTC"],
  },
  {
    date: "2025 to 2026",
    role: "President",
    org: "Science Club, Panther Creek High School",
    body: "Led the club's weekly meetings and officers.",
    tags: ["Leadership"],
  },
];

export const awards = [
  { place: "Semifinalist", name: "US Biology Olympiad", scope: "National" },
  { place: "National level", name: "US Chemistry Olympiad", scope: "American Chemical Society" },
  { place: "8th", name: "IIT Invitational Science Bowl", scope: "National invitational" },
  { place: "4th to 5th", name: "Science Olympiad", scope: "Varsity states: Remote Sensing, Designer Genes, Engineering CAD" },
  { place: "2nd", name: "NorthSouth Essay Writing", scope: "State" },
  { place: "Winner", name: "Congressional App Challenge", scope: "North Carolina 12th Congressional District" },
  { place: "2nd", name: "DECA", scope: "State, with 1st at districts" },
  { place: "Impact", name: "FTC Impact Award", scope: "FIRST Tech Challenge team" },
];

export const toolkit = {
  Hardware: ["KiCad", "Onshape", "ESP32", "Arduino", "Embedded C", "3D printing"],
  Software: ["Python", "OpenCV", "TypeScript", "Next.js", "Supabase", "Swift"],
};

export const EMAIL = "sohumvajaria@gmail.com";
export const GITHUB = "https://github.com/sohumvajaria";

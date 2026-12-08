import {
  TeamMember,
  Award,
  RobotSpecification,
  EngineeringProject,
  GalleryItem,
  SiteSettings,
  JourneyMilestone,
} from "@/types";
import { siteImages } from "@/data/siteImages";
import { allGalleryItems } from "@/data/galleryData";

export const initialSiteSettings: SiteSettings = {
  teamName: "TEAM 11 CM SHRI",
  teamNumber: "297",
  tagline: "INNOVATE. ENGINEER. INSPIRE.",
  school: "CMS Sec-11, Rohini",
  competition: "National Robotics League (NRL) 2026 — HYPERDRIVE",
  teamCaptain: "Mayank",
  contactEmail: "team11cmshri@gmail.com",
  disclaimer: "This site represents our own team, not the official NRL organisation.",
  closingLine: "TOGETHER, WE GO FURTHER.",
  socials: {
    youtube: "https://www.youtube.com/@Team11CMshriRohini",
    instagram: "https://www.instagram.com/team11cmshri?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==",
    discord: "https://discord.com",
    github: "https://github.com",
  },
  heroText: {
    heading: "TEAM 11 CM SHRI",
    subheading:
      "We are a team of passionate student innovators, engineers and problem-solvers. We design, build and program robots to take on real engineering challenges.",
    primaryButtonText: "EXPLORE OUR JOURNEY",
    primaryButtonLink: "/team-portfolio",
    secondaryButtonText: "MEET OUR TEAM",
    secondaryButtonLink: "/team-portfolio#members",
  },
};

// Exactly 10 members in official order, both Kunal entries distinct
export const initialTeamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Mayank",
    role: "Team Captain",
    bio: "Leads team operations, technical coordination, strategy, and competition execution for NRL 2026 HYPERDRIVE.",
    image: siteImages.team.confettiCelebration,
    order: 1,
    responsibilities: [
      "Team leadership & overall project management",
      "Strategy planning and drive-team coordination",
      "Alliance strategy & competition execution",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-2",
    name: "Aarav",
    role: "Lead Designer",
    bio: "Leads the industrial design and visual architecture for HyperDrive-V1 and TEAM 11 CM SHRI brand systems. Oversees mechanical layout concepts, aerodynamic bodywork integration, and structural ergonomics from initial sketches to competition hardware. Coordinates with sub-teams to align aesthetic presentation with high-durability engineering standards. Ensures every robot sub-assembly and pit asset reflects cohesive, precision-built competition quality.",
    image: siteImages.team.groupWithRobot,
    order: 2,
    responsibilities: [
      "Lead robot architecture & aesthetic systems",
      "Structural ergonomics & assembly review",
      "Brand identity & visual engineering integration",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-3",
    name: "Gagan",
    role: "Programmer",
    bio: "Authors core autonomous routines, sensor fusion pipelines, and deterministic state-machine firmware for HyperDrive-V1. Implements ultrasonic waypoint tracking, closed-loop drive calibration, and real-time telemetry tuning in embedded C++. Collaborates closely during field trials to isolate edge cases and boost competition run repeatability. Ensures responsive failsafe behavior across both autonomous and driver-controlled arena phases.",
    image: siteImages.team.groupWithRobot,
    order: 3,
    responsibilities: [
      "Embedded C++ state-machine firmware",
      "Autonomous navigation & sensor tuning",
      "Real-time telemetry & drive calibration",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-4",
    name: "Aayush",
    role: "Award Submitter",
    bio: "Manages official award submissions, judging criteria mapping, and impact portfolios for National Robotics League 2026 events. Organizes evidence of team milestones, engineering breakthroughs, and community outreach into clear, judge-ready dossiers. Coordinates closely with project leads so submission deadlines and competition rubrics are consistently met. Helped present the documentation supporting our Changemaker and Autonomous Challenge honors.",
    image: siteImages.team.groupWithRobot,
    order: 4,
    responsibilities: [
      "NRL award submissions & rubric alignment",
      "Evidence compilation & judging dossiers",
      "Impact storytelling & deadline management",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-5",
    name: "Anuskha",
    role: "Designer",
    bio: "Crafts graphic visuals, pit display collateral, and clean component UI layouts that define TEAM 11 CM SHRI's identity. Contributes to hardware visual mockups, apparel artwork, and technical diagram clarity across portfolios. Works alongside lead designers to iterate quickly on typography, color balance, and competition booth materials. Brings cohesive visual storytelling to every team showcase and presentation.",
    image: siteImages.team.groupWithRobot,
    order: 5,
    responsibilities: [
      "Graphic & competition booth design",
      "Technical diagram formatting & layout",
      "Team apparel & visual asset craft",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-6",
    name: "Anshika",
    role: "Designer",
    bio: "Contributes creative direction, layout styling, and presentation design across TEAM 11 CM SHRI's digital and print showcases. Helps refine competition infographics, slide decks, and hardware explainers so technical concepts communicate clearly. Partners with engineering and documentation leads to polish visual consistency across deliverables. Supports branding execution from early studio concepts through final arena displays.",
    image: siteImages.team.jerseyDesign,
    order: 6,
    responsibilities: [
      "Presentation decks & infographic design",
      "Hardware explainer visuals & branding",
      "Digital portfolio styling & layout review",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-7",
    name: "Avika",
    role: "Documentation Lead",
    bio: "Leads technical documentation across the Engineering Portfolio, build logs, test matrices, and Changemaker research records. Synthesizes CAD iterations, wiring schematics, and trial results into structured, traceable engineering chapters. Coordinates contributor updates and editorial reviews to maintain accuracy, clarity, and submission readiness. Ensures every engineering trade-off and competition lesson learned is thoroughly documented.",
    image: siteImages.team.groupWithRobot,
    order: 7,
    responsibilities: [
      "Engineering Portfolio editorial lead",
      "Season build logs & trial traceability",
      "Changemaker & technical whitepaper compilation",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-8",
    name: "Kunal Mittal",
    role: "Part Assembler",
    bio: "Specializes in mechanical assembly, precision fastening, and structural drivetrain integration for HyperDrive-V1. Translates CAD specifications into tournament-ready hardware with clean alignment, motor mounting, and wheel-hub balance. Conducts pre-match mechanical inspections and rapid pit-lane repairs between heats to keep the robot operating at peak reliability.",
    image: siteImages.team.groupWithRobot,
    order: 8,
    responsibilities: [
      "Mechanical assembly & drivetrain build",
      "Pre-match hardware inspection & torque checks",
      "Rapid pit-lane repairs & part integration",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-9",
    name: "Kunal",
    role: "Web Designer & Human Player",
    bio: "Designs and refines TEAM 11 CM SHRI's interactive web presence while serving as an active Human Player on the competition field. Combines responsive front-end interface craft with sharp situational awareness during high-pressure arena matches. Coordinates game-piece handling and drive-team communication from the alliance station during live heats. Bridges clean digital showcase design with split-second match-day execution.",
    image: siteImages.team.groupWithRobot,
    order: 9,
    responsibilities: [
      "Web interface design & interactive layouts",
      "On-field Human Player match execution",
      "Drive-team coordination & game-element handling",
    ],
    joinedSeason: "2025–2026",
  },
  {
    id: "member-10",
    name: "Aviyansh",
    role: "CAD Designer",
    bio: "Develops 3D CAD assemblies, parametric brackets, and virtual chassis clearances for HyperDrive-V1 prior to fabrication. Translates drivetrain concepts into accurate structural models ready for multi-part integration and tolerance checks. Collaborates with fabrication leads to catch interference issues early and refine center-of-gravity placement. Produces crisp 3D exports and technical views showcased across the Engineering Portfolio.",
    image: siteImages.team.groupWithRobot,
    order: 10,
    responsibilities: [
      "3D CAD assembly & parametric modeling",
      "Chassis tolerances & clearance validation",
      "Technical blueprint exports & mechanism design",
    ],
    joinedSeason: "2025–2026",
  },
];

// Exactly confirmed 2026 awards - no invented stats or ranks
// Trophy photos: change siteImages.awards.trophyAutonomous / trophyChangemaker in src/data/siteImages.ts
export const initialAwards: Award[] = [
  {
    id: "award-autonomous-2026",
    title: "Autonomous Navigation Champions",
    competition: "National Robotics League (NRL) 2026 — HYPERDRIVE",
    year: 2026,
    category: "Autonomous Robotics & Control",
    description:
      "Awarded for exceptional performance in autonomous navigation, obstacle detection, and software state machine execution during the NRL 2026 HYPERDRIVE competition rounds.",
    awardPhoto: siteImages.awards.trophyAutonomous,
    certificateImage: "",
    date: "February 2026",
    location: "Delhi Regional, India",
    highlights: [
      "Precision trajectory tracking with multi-sensor input",
      "Reliable fail-safe recovery algorithms",
      "Demonstrated autonomous operation under strict time constraints",
    ],
  },
  {
    id: "award-changemaker-2026",
    title: "The Changemakers Award",
    competition: "National Robotics League (NRL) 2026 — HYPERDRIVE",
    year: 2026,
    category: "Sustainable Innovation & Engineering",
    description:
      "Awarded for our scientific engineering project 'Harnessing Sea Waves for a Greener Tomorrow' — an Autonomous Ocean Wave Energy Generator with Intelligent Storm Protection utilizing Point Absorber technology, Arduino firmware, and active ballast control.",
    awardPhoto: siteImages.awards.trophyChangemaker,
    certificateImage: "",
    documentUrl: siteImages.documents.changemakerPdf,
    date: "February 2026",
    location: "Delhi Regional, India",
    highlights: [
      "Point Absorber Wave Energy Converter (WEC) design",
      "Autonomous 3-mode storm protection state machine (Normal, Storm, Recovery)",
      "Tinkercad simulated circuit and Arduino C++ control firmware",
      "Direct alignment with UN SDGs 7, 13, and 14",
    ],
  },
];

export const initialRobot: RobotSpecification = {
  id: "robot-nrl-2026",
  name: "HyperDrive-V1",
  season: "NRL 2026 — HYPERDRIVE",
  category: "Mobile Arena Robotics",
  status: "Competition Ready & Field Proven",
  heroImage: siteImages.robot.competition,
  galleryImages: [
    siteImages.robot.competition,
    siteImages.team.groupWithRobot,
    siteImages.hero.winningTeam,
    siteImages.branding.bannerFabric,
  ],
  mechanical: {
    chassis: "Precision-machined structural aluminum frame with modular acrylic component decks",
    drivetrain: "4-Wheel Independent Drive with high-torque DC planetary geared drive motors",
    wheels: "High-traction competition wheels with reinforced composite hubs",
    dimensions: "To be updated",
    weight: "To be updated",
    materials: "Aluminum 6061 alloy, laser-cut acrylic decks, stainless steel fasteners",
    description:
      "The chassis provides a lightweight yet rigid foundation designed for maximum agility, stable weight distribution, and rapid field serviceability during high-intensity NRL matches.",
  },
  electronics: {
    controller: "Custom handheld dual-stick wireless remote controller with real-time RF telemetry link",
    microcontroller: "High-speed onboard processing unit with dedicated PWM and GPIO bus",
    motorDrivers: "Dual H-Bridge high-current motor drivers with thermal and overcurrent protection",
    powerSystem: "Rechargeable high-discharge LiPo battery pack with regulated buck converter rails",
    sensors: [
      "Front ultrasonic proximity rangefinder (obstacle detection)",
      "High-contrast optical line tracking array",
      "Inertial Measurement Unit (IMU) gyro & accelerometer",
      "Real-time battery voltage monitoring telemetry",
    ],
    description:
      "Clean, modular wiring with color-coded power distribution, common ground bus, and isolated sensor signals to prevent electromagnetic interference during motor surges.",
  },
  programming: {
    language: "C++ / Embedded Control Firmware",
    architecture: "Deterministic finite state machine with interrupt-driven sensor telemetry",
    autonomousRoutines: [
      "Autonomous Challenge arena run & precision waypoint docking",
      "Real-time obstacle avoidance with ultrasonic distance thresholding",
      "Adaptive speed profiling for straight sprints and sharp pivot turns",
    ],
    telemetry: "Real-time RF serial telemetry logging for diagnostics and match tuning",
    description:
      "Structured embedded firmware featuring non-blocking timing loops, PID motor velocity control, and instant emergency stop overrides.",
  },
  developmentStages: [
    {
      stage: "Stage 01",
      title: "Problem Definition & Game Analysis",
      description: "Deconstructed NRL 2026 HYPERDRIVE game manual, scoring cycles, and arena geometry constraints.",
      status: "Completed",
    },
    {
      stage: "Stage 02",
      title: "Chassis & Drivetrain CAD Prototyping",
      description: "Evaluated wheel configurations and motor gear ratios; modeled frame assembly for rigid shock absorption.",
      status: "Completed",
    },
    {
      stage: "Stage 03",
      title: "Electronics Integration & Power Bus",
      description: "Assembled battery regulation, motor controllers, and sensor harness with quick-disconnect service terminals.",
      status: "Completed",
    },
    {
      stage: "Stage 04",
      title: "Autonomous Routine Calibration & Arena Testing",
      description: "Tuned PID coefficients, obstacle thresholds, and autonomous match sequences under full competition conditions.",
      status: "Completed",
    },
  ],
};

export const initialProjects: EngineeringProject[] = [
  {
    id: "proj-changemaker-wave",
    title: "Autonomous Ocean Wave Energy Generator with Intelligent Storm Protection",
    category: "Changemaker",
    subtitle: "Harnessing Sea Waves for a Greener Tomorrow",
    summary:
      "A Point Absorber Wave Energy Converter (WEC) engineered with robotic submersion and zero-crew autonomous recovery to survive extreme sea weather while generating clean, continuous electricity.",
    description:
      "To address India's growing clean energy demand and the severe cyclone damage that paralyzes conventional marine generators, TEAM 11 CM SHRI engineered an autonomous point absorber. Utilizing Faraday's Law of Induction and Archimedes' Principle, the unit converts vertical wave heave into electricity during calm conditions. When ultrasonic and turbulence sensors detect dangerous wave crests, a servo-actuated ballast submerges the system underwater to prevent mechanical destruction, surfacing automatically after 4 seconds of calm water.",
    keyFeatures: [
      "Point Absorber WEC capturing vertical wave heave",
      "Intelligent Storm Survival: Automated servo dive mechanism",
      "Zero-Crew Autonomous Recovery via state machine logic",
      "Real-time I2C 16x2 LCD telemetry & 3-color diagnostic LEDs",
      "Corrosion-resistant marine HDPE & SS316 structural framing",
    ],
    specifications: {
      "Operating Architecture": "Point Absorber Wave Energy Converter",
      "Microcontroller": "Arduino Uno R3",
      "Wave Height Sensor": "HC-SR04 Ultrasonic Sensor (<100 cm triggers alert)",
      "Turbulence Proxy": "250 kΩ Potentiometer (>700 triggers storm dive)",
      "Ballast Actuator": "Positional Micro Servo (0° Surface, 90° Dive, 45° Recovery)",
      "Generator Simulation": "DC Motor via PWM (180 Normal, 0 Braked/Standby)",
      "Status Interface": "16x2 I2C LCD + Green/Red/Yellow LEDs",
      "Recovery Delay": "4,000 ms (4s) verified calm condition hold",
    },
    images: [
      siteImages.awards.ceremonyStage,
      siteImages.team.groupWithRobot,
    ],
    documentation: [
      {
        title: "Official Changemaker Portfolio PDF (14 Pages)",
        url: siteImages.documents.changemakerPdf,
        type: "PDF Document",
      },
    ],
    codeSnippets: [
      {
        language: "cpp",
        filename: "WaveEnergyStormProtection.ino",
        code: `// Autonomous Ocean Wave Energy Generator - Firmware State Machine
#include <Servo.h>
#include <Adafruit_LiquidCrystal.h>

Adafruit_LiquidCrystal lcd(0);
const int trigPin = 9;
const int echoPin = 10;
const int turbulencePin = A0;
const int greenLED = 2;
const int redLED = 3;
const int yellowLED = 4;
const int generatorPin = 5;
const int ballastPin = 6;

Servo ballastServo;
enum SystemMode { NORMAL, STORM, RECOVERY };
SystemMode currentMode = NORMAL;

const int dangerousWaveDistance = 100;
const int dangerousTurbulence = 700;
unsigned long calmStartTime = 0;
const unsigned long recoveryDelay = 4000;

void setup() {
  Serial.begin(9600);
  lcd.begin(16, 2);
  lcd.setBacklight(1);
  lcd.print("Wave Energy Sys");
  delay(1500);
  lcd.clear();
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(greenLED, OUTPUT);
  pinMode(redLED, OUTPUT);
  pinMode(yellowLED, OUTPUT);
  pinMode(generatorPin, OUTPUT);
  ballastServo.attach(ballastPin);
  ballastServo.write(0);
}

void loop() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  int waveDistance = duration * 0.034 / 2;
  int turbulence = analogRead(turbulencePin);
  bool isStorm = (waveDistance < dangerousWaveDistance) || (turbulence > dangerousTurbulence);
  if (isStorm) { currentMode = STORM; calmStartTime = 0; }
  else if (currentMode == STORM && !isStorm) { currentMode = RECOVERY; calmStartTime = millis(); }
  else if (currentMode == RECOVERY && !isStorm) {
    if (millis() - calmStartTime >= recoveryDelay) currentMode = NORMAL;
  }
  executeMode(waveDistance, turbulence);
  delay(300);
}`,
      },
    ],
    status: "Completed",
  },
  {
    id: "proj-hyperdrive-chassis",
    title: "Competition Drivetrain & High-Rigidity Chassis",
    category: "Mechanical",
    subtitle: "Built for Agile Arena Maneuvering",
    summary:
      "A rugged, balanced 4-wheel robotic platform built for rapid acceleration, zero-slip pivoting, and impact absorption in NRL 2026 matches.",
    description:
      "Engineered to withstand the demanding cycles of NRL 2026 HYPERDRIVE, this mechanical base utilizes structural aluminum channels bolted with aircraft-grade fasteners and vibration-damping neoprene bushings.",
    keyFeatures: [
      "Rigid aluminum extrusion structural geometry",
      "Low center of mass for high-speed stability",
      "Quick-swap battery and component mount system",
      "Impact-resistant front bumper structure",
    ],
    specifications: {
      "Drive System": "4-Wheel Direct Geared Drive",
      "Frame Material": "Extruded Aluminum & Laser-Cut Acrylic",
      "Tread Type": "High-traction competition rubber",
      "Dimensions": "To be updated",
      "Weight": "To be updated",
    },
    images: [siteImages.robot.competition, siteImages.team.groupWithRobot],
    status: "Completed",
  },
  {
    id: "proj-telemetry-controller",
    title: "Custom Dual-Stick Wireless Remote Controller",
    category: "Electronics",
    subtitle: "Low-Latency RF Telemetry & Control Interface",
    summary:
      "A handheld competition remote built for low latency response, ergonomic driver grip, and bi-directional telemetry feedback.",
    description:
      "Designed specifically for our drive team, the handheld controller integrates precision analog joysticks with spring-centering, tactical toggle switches for autonomous triggers, and RF transceiver communication with hardware packet verification.",
    keyFeatures: [
      "Dual analog thumbsticks for smooth drive and mechanism control",
      "Dedicated multi-position autonomous mode selector switches",
      "Long-range RF communication with frequency-hopping capability",
      "Lightweight ergonomic casing engineered for extended driving sessions",
    ],
    specifications: {
      "Controller Type": "Custom Handheld Dual-Stick Remote",
      "Communication": "2.4 GHz Low-Latency Wireless Transceiver",
      "Power Source": "Internal Rechargeable Lithium Cell",
      "Battery Life": "To be updated",
      "Operating Range": "To be updated",
    },
    images: [siteImages.team.groupWithRobot, siteImages.hero.winningTeam],
    status: "Completed",
  },
  {
    id: "proj-autonomous-pathing",
    title: "Autonomous Navigation & Decision State Machine",
    category: "Software",
    subtitle: "Award-Winning Precision Control System",
    summary:
      "Deterministic embedded software delivering rapid obstacle avoidance, waypoint tracking, and autonomous game scoring.",
    description:
      "Winner of the Autonomous Navigation Champions award at NRL 2026 HYPERDRIVE, this software framework executes real-time sensor polling and state transitions without operating system overhead.",
    keyFeatures: [
      "Non-blocking cyclical executive architecture",
      "Ultrasonic distance filtering and safety thresholds",
      "Optical line tracking alignment for arena boundaries",
      "Deterministic fail-safe states for instant collision avoidance",
    ],
    specifications: {
      "Language": "C++",
      "Loop Frequency": "100 Hz deterministic execution cycle",
      "Sensor Polling": "Ultrasonic HC-SR04 & Infrared line sensors",
      "Safety Features": "Instant emergency brake and signal loss protection",
    },
    images: [siteImages.awards.ceremonyStage, siteImages.hero.winningTeam],
    status: "Completed",
  },
];

export const initialGallery: GalleryItem[] = allGalleryItems;

export const initialJourney: JourneyMilestone[] = [
  {
    year: "2025",
    month: "October",
    title: "Team Formation & Recruitment",
    description:
      "TEAM 11 CM SHRI formed at CMS Sec-11, Rohini under the leadership of Team Captain Mayank. 10 passionate student innovators united to prepare for the National Robotics League.",
    category: "Founding",
  },
  {
    year: "2025",
    month: "November",
    title: "Game Analysis & Subsystem R&D",
    description:
      "Detailed study of the NRL 2026 HYPERDRIVE rules, arena physics, autonomous criteria, and rapid-prototyping of our 4-wheel aluminum chassis.",
    category: "Development",
  },
  {
    year: "2025",
    month: "December",
    title: "Changemaker Environmental Project Initiation",
    description:
      "Initiated research on ocean wave kinetic energy to create 'Harnessing Sea Waves for a Greener Tomorrow'. Designed the Tinkercad circuit simulation and Arduino C++ storm protection state machine.",
    category: "Development",
  },
  {
    year: "2026",
    month: "January",
    title: "HyperDrive-V1 System Assembly & Field Testing",
    description:
      "Integrated mechanical frame, high-torque geared motors, custom dual-stick remote, and autonomous sensor array. Executed extensive driver practice runs.",
    category: "Development",
  },
  {
    year: "2026",
    month: "February",
    title: "NRL 2026 HYPERDRIVE Championship",
    description:
      "Competed at the Delhi Regional Championship against leading school robotics teams. Successfully demonstrated field prowess and autonomous consistency.",
    category: "Competition",
  },
  {
    year: "2026",
    month: "February",
    title: "Double Award Victory: Autonomous & Changemaker",
    description:
      "Honored with both the Autonomous Navigation Champions and the Changemakers Award at NRL 2026 — validating our technical execution and sustainable innovation.",
    category: "Award",
  },
];

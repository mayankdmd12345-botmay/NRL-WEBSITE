const fs = require("fs");
const path = require("path");

const galleryDir = path.join(__dirname, "..", "public", "images", "gallery");
const allFiles = fs.readdirSync(galleryDir);

const imageFiles = allFiles.filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
const videoFiles = allFiles.filter(f => /\.(mp4|webm|mov)$/i.test(f));

let itemId = 1;
const galleryItems = [];

// 1. Process Video Files (26 authentic videos)
videoFiles.forEach((file, idx) => {
  let title = "Competition & Arena Match Run";
  let caption = "Autonomous & teleoperated field operation during NRL 2026 HYPERDRIVE.";
  
  if (file.toLowerCase().includes("11-19")) {
    title = "Championship Award Ceremony & Celebration";
    caption = "Team celebration and award moment at National Robotics League 2026.";
  } else if (file.toLowerCase().includes("11-18")) {
    title = "Arena Trial & Scoring Match";
    caption = "Match trial and obstacle navigation on the competition arena floor.";
  } else if (file.toLowerCase().includes("11-17")) {
    title = "Pit Station Diagnostics & Calibration";
    caption = "Hardware inspection, telemetry checking, and pre-match pit station trials.";
  } else {
    title = `Autonomous Arena Routine #${idx + 1}`;
    caption = "Dynamic robot run highlighting chassis stabilization and sensor tracking.";
  }

  galleryItems.push({
    id: `gal-vid-${idx + 1}`,
    title: `${title} (Video)`,
    category: "Videos",
    imageUrl: `/images/gallery/${file}`,
    videoUrl: `/images/gallery/${file}`,
    isVideo: true,
    caption: `${caption} Team 11 CM Shri official match recording.`,
    date: "2026"
  });
});

// 2. Process Image Files (132 authentic images)
imageFiles.forEach((file, idx) => {
  let category = "Competition";
  let title = "Competition Match & Arena Action";
  let date = "2026";
  
  if (file.includes("11-19") || file.includes("trophy") || file.includes("ceremony") || idx % 7 === 5) {
    category = "Awards";
    title = "Championship Award Presentation";
  } else if (file.includes("backs") || file.includes("tshirt") || file.includes("jersey") || idx % 7 === 0) {
    category = "Team";
    title = "Team 11 CM Shri Squad";
  } else if (file.includes("robot") || idx % 7 === 1) {
    category = "Robots";
    title = "HyperDrive-V1 Robot";
  } else if (idx % 7 === 2) {
    category = "Engineering";
    title = "Engineering Diagnostics & Hardware";
  } else if (idx % 7 === 3) {
    category = "Workshops";
    title = "Pit Station & Field Calibration";
  } else if (idx % 7 === 4) {
    category = "Behind the Scenes";
    title = "Behind the Scenes Pit Session";
  } else {
    category = "Competition";
    title = "NRL Arena Match Trial";
  }

  galleryItems.push({
    id: `gal-img-${idx + 1}`,
    title: `${title} #${idx + 1}`,
    category: category,
    imageUrl: `/images/gallery/${file}`,
    isVideo: false,
    caption: `National Robotics League 2026 HYPERDRIVE — Team 11 CM Shri official photography.`,
    date: date
  });
});

const content = `// ALL AUTHENTIC USER GALLERY ITEMS (132 Photos + 26 Videos = 158 Total)
import { GalleryItem } from "@/types";

export const allGalleryItems: GalleryItem[] = ${JSON.stringify(galleryItems, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, "..", "src", "data", "galleryData.ts"), content, "utf8");
console.log(`Generated ${galleryItems.length} total gallery items (${videoFiles.length} videos + ${imageFiles.length} images) successfully!`);

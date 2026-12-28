import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "independence-cup-participants.json");

export const VALID_DIVISIONS = [
  "Division A (1800 upward)",
  "Division B (1600–1799)",
  "Division C (1599 downward)",
];

export const ADMIN_PIN = process.env.GISC_ADMIN_PIN || "SCAG2027";

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf8");
  }
}

export function readParticipants() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeParticipants(list) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function generatePassId(existingList) {
  let maxNum = 0;
  for (const p of existingList) {
    const match = String(p.passId || "").match(/GISC-2027-(\d+)/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `GISC-2027-${String(maxNum + 1).padStart(3, "0")}`;
}

export function normalizeRating(value) {
  if (value === null || value === undefined || String(value).trim() === "") {
    return null;
  }
  const num = parseInt(String(value).replace(/[^\d]/g, ""), 10);
  return Number.isNaN(num) ? null : num;
}

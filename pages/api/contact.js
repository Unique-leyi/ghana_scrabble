import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTACT_FILE = path.join(DATA_DIR, "scag-contact-messages.json");

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body || {};
  const fullname = String(body.fullname || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "General Inquiry").trim();
  const message = String(body.message || "").trim();

  if (fullname.length < 2) {
    return res.status(400).json({ error: "Please enter your full name." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (message.length < 10) {
    return res
      .status(400)
      .json({ error: "Please enter a message of at least 10 characters." });
  }

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing = [];
  if (fs.existsSync(CONTACT_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(CONTACT_FILE, "utf8"));
      if (Array.isArray(parsed)) existing = parsed;
    } catch {}
  }

  const entry = {
    id: `msg-${Date.now()}`,
    fullname,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    CONTACT_FILE,
    JSON.stringify([entry, ...existing], null, 2),
    "utf8"
  );

  return res.status(200).json({ ok: true, message: "Message sent successfully." });
}

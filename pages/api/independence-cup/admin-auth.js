import { ADMIN_PIN } from "../../../lib/independenceCupStore";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const pin = String((req.body && req.body.pin) || "").trim();
  if (pin && pin === ADMIN_PIN) {
    return res.status(200).json({ authenticated: true });
  }

  return res.status(401).json({
    authenticated: false,
    error: "Invalid director passcode.",
  });
}

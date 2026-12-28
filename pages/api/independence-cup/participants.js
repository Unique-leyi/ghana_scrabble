import {
  ADMIN_PIN,
  VALID_DIVISIONS,
  generatePassId,
  normalizeRating,
  readParticipants,
  writeParticipants,
} from "../../../lib/independenceCupStore";

function isAuthorizedAdmin(req) {
  const headerPin = req.headers["x-admin-pin"];
  return typeof headerPin === "string" && headerPin.trim() === ADMIN_PIN;
}

export default function handler(req, res) {
  if (req.method === "GET") {
    const participants = readParticipants();
    const isAdmin = isAuthorizedAdmin(req);

    // Public roster hides private contact info (email/phone) unless admin is authenticated
    const safeList = isAdmin
      ? participants
      : participants.map(({ email, phone, notes, ...publicFields }) => publicFields);

    return res.status(200).json({
      participants: safeList,
      counts: {
        total: participants.length,
        divisionA: participants.filter(
          (p) => p.division === "Division A (1800 upward)"
        ).length,
        divisionB: participants.filter(
          (p) => p.division === "Division B (1600–1799)"
        ).length,
        divisionC: participants.filter(
          (p) => p.division === "Division C (1599 downward)"
        ).length,
        confirmed: participants.filter((p) => p.status === "Confirmed").length,
        pending: participants.filter((p) => p.status !== "Confirmed").length,
      },
    });
  }

  if (req.method === "POST") {
    const body = req.body || {};
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const country = String(body.country || "Ghana").trim();
    const club = String(body.club || "").trim();
    const gender = String(body.gender || "").trim();
    const division = VALID_DIVISIONS.includes(body.division)
      ? body.division
      : "Division A (1800 upward)";
    const rating = normalizeRating(body.rating);
    const wespaId = String(body.wespaId || "").trim();
    const notes = String(body.notes || "").trim();

    if (!isAuthorizedAdmin(req) && (rating === null || rating < 0 || rating > 3000)) {
      return res.status(400).json({
        error: "A valid WESPA / PANASA rating (0–3000) is required.",
      });
    }

    if (rating !== null) {
      const expectedDivision =
        rating >= 1800
          ? "Division A (1800 upward)"
          : rating >= 1600
          ? "Division B (1600–1799)"
          : "Division C (1599 downward)";

      if (!isAuthorizedAdmin(req) && division !== expectedDivision) {
        return res.status(400).json({
          error: `Rating ${rating} belongs to ${expectedDivision}. Please change your rating number to select another division.`,
        });
      }
    }

    if (fullName.length < 2) {
      return res.status(400).json({
        error: "Please provide a valid full name.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({
        error: "Please provide a valid email address.",
      });
    }

    if (phone && phone.replace(/\D/g, "").length < 7) {
      return res.status(400).json({
        error: "Please provide a valid phone number.",
      });
    }

    const participants = readParticipants();
    const adminCreated = isAuthorizedAdmin(req);
    const status =
      adminCreated && body.status === "Confirmed" ? "Confirmed" : "Pending";

    const newParticipant = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      passId: generatePassId(participants),
      fullName,
      email,
      phone,
      country: country || "Ghana",
      club,
      gender,
      division,
      rating,
      wespaId,
      fee: 200,
      status,
      notes,
      registeredAt: new Date().toISOString(),
    };

    const updated = [newParticipant, ...participants];
    writeParticipants(updated);

    return res.status(201).json({
      participant: newParticipant,
      message: "Registration recorded successfully.",
    });
  }

  if (req.method === "PATCH") {
    if (!isAuthorizedAdmin(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }

    const body = req.body || {};
    const id = String(body.id || "").trim();
    if (!id) {
      return res.status(400).json({ error: "Participant ID is required." });
    }

    const participants = readParticipants();
    const index = participants.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Participant not found." });
    }

    const existing = participants[index];
    const updatedParticipant = {
      ...existing,
      fullName:
        body.fullName !== undefined
          ? String(body.fullName).trim() || existing.fullName
          : existing.fullName,
      email:
        body.email !== undefined ? String(body.email).trim() : existing.email,
      phone:
        body.phone !== undefined ? String(body.phone).trim() : existing.phone,
      country:
        body.country !== undefined
          ? String(body.country).trim() || existing.country
          : existing.country,
      club: body.club !== undefined ? String(body.club).trim() : existing.club,
      wespaId:
        body.wespaId !== undefined
          ? String(body.wespaId).trim()
          : existing.wespaId,
      division:
        body.division !== undefined && VALID_DIVISIONS.includes(body.division)
          ? body.division
          : existing.division,
      rating:
        body.rating !== undefined
          ? normalizeRating(body.rating)
          : existing.rating,
      status:
        body.status === "Confirmed" || body.status === "Pending"
          ? body.status
          : existing.status,
      notes:
        body.notes !== undefined ? String(body.notes).trim() : existing.notes,
      updatedAt: new Date().toISOString(),
    };

    participants[index] = updatedParticipant;
    writeParticipants(participants);

    return res.status(200).json({ participant: updatedParticipant });
  }

  if (req.method === "DELETE") {
    if (!isAuthorizedAdmin(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }

    const id = String(req.query.id || (req.body && req.body.id) || "").trim();
    if (!id) {
      return res.status(400).json({ error: "Participant ID is required." });
    }

    const participants = readParticipants();
    const filtered = participants.filter((p) => p.id !== id);
    if (filtered.length === participants.length) {
      return res.status(404).json({ error: "Participant not found." });
    }

    writeParticipants(filtered);
    return res.status(200).json({ deletedId: id });
  }

  res.setHeader("Allow", ["GET", "POST", "PATCH", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}

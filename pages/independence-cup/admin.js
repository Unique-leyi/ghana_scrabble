import React, { useCallback, useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  FiCheck,
  FiChevronRight,
  FiDownload,
  FiEdit2,
  FiLock,
  FiPlus,
  FiSearch,
  FiShield,
  FiTrash2,
  FiUnlock,
  FiX,
} from "react-icons/fi";
import PortalNavbar from "../../src/components/IndependenceCup/PortalNavbar";
import PortalFooter from "../../src/components/IndependenceCup/PortalFooter";

const DIVISIONS = [
  "Division A (1800 upward)",
  "Division B (1600–1799)",
  "Division C (1599 downward)",
];

const EMPTY_FORM = {
  id: "",
  fullName: "",
  email: "",
  phone: "",
  country: "Ghana",
  club: "",
  rating: "",
  wespaId: "",
  division: "Division A (1800 upward)",
  status: "Confirmed",
  notes: "",
};

export default function IndependenceCupAdminPage() {
  const [pin, setPin] = useState("");
  const [authPin, setAuthPin] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [participants, setParticipants] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    divisionA: 0,
    divisionB: 0,
    divisionC: 0,
    confirmed: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(false);
  const [activeDivision, setActiveDivision] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editorMode, setEditorMode] = useState("add");
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  const fetchRoster = useCallback(async (activePin) => {
    if (!activePin) return;
    setLoading(true);
    try {
      const res = await fetch("/api/independence-cup/participants", {
        headers: { "x-admin-pin": activePin },
      });
      const data = await res.json();
      setParticipants(Array.isArray(data.participants) ? data.participants : []);
      if (data.counts) setCounts(data.counts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("gisc_admin_pin");
      if (saved) {
        setAuthPin(saved);
        fetchRoster(saved);
      }
    } catch {}
  }, [fetchRoster]);

  const handleUnlock = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/independence-cup/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        throw new Error(data.error || "Invalid passcode.");
      }
      setAuthPin(pin.trim());
      try {
        sessionStorage.setItem("gisc_admin_pin", pin.trim());
      } catch {}
      setPin("");
      fetchRoster(pin.trim());
    } catch (err) {
      setAuthError(err.message || "Authentication failed.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLock = () => {
    setAuthPin("");
    setParticipants([]);
    try {
      sessionStorage.removeItem("gisc_admin_pin");
    } catch {}
  };

  const flash = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3500);
  };

  const handleToggleStatus = async (participant) => {
    const nextStatus =
      participant.status === "Confirmed" ? "Pending" : "Confirmed";
    const res = await fetch("/api/independence-cup/participants", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pin": authPin,
      },
      body: JSON.stringify({ id: participant.id, status: nextStatus }),
    });
    if (res.ok) {
      await fetchRoster(authPin);
      flash(`${participant.fullName} marked as ${nextStatus}.`);
    }
  };

  const handleDelete = async (participant) => {
    const confirmed = window.confirm(
      `Remove ${participant.fullName} (${participant.passId}) from the tournament roster?`
    );
    if (!confirmed) return;
    const res = await fetch(
      `/api/independence-cup/participants?id=${encodeURIComponent(
        participant.id
      )}`,
      {
        method: "DELETE",
        headers: { "x-admin-pin": authPin },
      }
    );
    if (res.ok) {
      await fetchRoster(authPin);
      flash(`${participant.fullName} removed from roster.`);
    }
  };

  const openAddModal = () => {
    setEditorMode("add");
    setFormState(EMPTY_FORM);
    setEditorOpen(true);
  };

  const openEditModal = (p) => {
    setEditorMode("edit");
    setFormState({
      id: p.id,
      fullName: p.fullName || "",
      email: p.email || "",
      phone: p.phone || "",
      country: p.country || "Ghana",
      club: p.club || "",
      rating: p.rating !== null && p.rating !== undefined ? String(p.rating) : "",
      wespaId: p.wespaId || "",
      division: p.division || DIVISIONS[0],
      status: p.status || "Pending",
      notes: p.notes || "",
    });
    setEditorOpen(true);
  };

  const handleSaveEditor = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const method = editorMode === "add" ? "POST" : "PATCH";
      const res = await fetch("/api/independence-cup/participants", {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": authPin,
        },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save player.");
      }
      setEditorOpen(false);
      await fetchRoster(authPin);
      flash(
        editorMode === "add"
          ? `${formState.fullName} added to roster.`
          : `${formState.fullName} updated.`
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return participants.filter((p) => {
      if (activeDivision !== "all" && p.division !== activeDivision) {
        return false;
      }
      if (statusFilter !== "all" && p.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(p.fullName || "").toLowerCase().includes(q) ||
        String(p.email || "").toLowerCase().includes(q) ||
        String(p.country || "").toLowerCase().includes(q) ||
        String(p.passId || "").toLowerCase().includes(q)
      );
    });
  }, [participants, activeDivision, statusFilter, search]);

  const handleExportCsv = () => {
    const headers = [
      "Pass ID",
      "Full Name",
      "Email",
      "Phone",
      "Country",
      "Club",
      "Division",
      "Rating",
      "WESPA ID",
      "Status",
      "Registered At",
    ];
    const rows = filtered.map((p) => [
      p.passId || "",
      p.fullName || "",
      p.email || "",
      p.phone || "",
      p.country || "",
      p.club || "",
      p.division || "",
      p.rating !== null && p.rating !== undefined ? p.rating : "Unrated",
      p.wespaId || "",
      p.status || "",
      p.registeredAt || "",
    ]);
    const csv = [headers, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ghana-independence-cup-2027-participants.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Head>
        <title>
          Director Admin Console | Ghana Independence Scrabble Cup 2027
        </title>
      </Head>

      <div className="min-h-screen bg-gisc-cream text-gisc-ink font-inter">
        <PortalNavbar />

        {/* HEADER BAND */}
        <section className="relative bg-gisc-green-deep bg-grid-forest text-gisc-cream pt-32 pb-14 sm:pt-36 sm:pb-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-gisc-cream/65 font-medium">
              <Link
                href="/independence-cup"
                className="hover:text-gisc-gold-bright"
              >
                Independence Cup
              </Link>
              <FiChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-gisc-gold-bright">Director Console</span>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gisc-gold-bright">
                  03 / TOURNAMENT DIRECTOR CONSOLE
                </p>
                <h1 className="mt-2 font-montserrat text-3xl sm:text-5xl font-extrabold text-gisc-cream">
                  Registration{" "}
                  <span className="font-playfair font-normal italic text-gisc-gold-bright">
                    Administration
                  </span>
                </h1>
              </div>

              {authPin && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="inline-flex items-center gap-2 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep px-5 py-2.5 font-montserrat text-xs font-bold"
                  >
                    <FiPlus className="w-4 h-4" />
                    <span>Add Player</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filtered.length === 0}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 disabled:opacity-40 border border-gisc-cream/25 text-gisc-cream px-4 py-2.5 font-montserrat text-xs font-semibold"
                  >
                    <FiDownload className="w-3.5 h-3.5 text-gisc-gold-bright" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLock}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gisc-red/50 bg-gisc-red/20 hover:bg-gisc-red/35 text-gisc-cream px-4 py-2.5 font-montserrat text-xs font-semibold"
                  >
                    <FiLock className="w-3.5 h-3.5" />
                    <span>Lock</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
        </section>

        {/* BODY */}
        <main className="bg-gisc-cream bg-grid-cream py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            {!authPin ? (
              /* PASSCODE GATE */
              <div className="max-w-md mx-auto rounded-3xl bg-gisc-cream-card border border-gisc-gold/40 p-8 shadow-[0_18px_45px_rgba(13,59,34,0.08)]">
                <div className="w-12 h-12 rounded-2xl bg-gisc-green text-gisc-gold-bright flex items-center justify-center">
                  <FiShield className="w-6 h-6" />
                </div>
                <h2 className="mt-5 font-montserrat text-2xl font-extrabold text-gisc-green">
                  Director Access Required
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-gisc-ink/75 leading-relaxed">
                  Enter the SCAG Tournament Director passcode to confirm player
                  payments, reassign divisions, add walk-in entrants, or export
                  rosters.
                </p>

                {authError && (
                  <p className="mt-4 rounded-xl bg-gisc-red/10 border border-gisc-red/30 px-3.5 py-2 text-xs font-semibold text-gisc-red">
                    {authError}
                  </p>
                )}

                <form onSubmit={handleUnlock} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Director Passcode
                    </label>
                    <input
                      type="password"
                      required
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="Enter passcode"
                      className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream py-3 px-6 font-montserrat text-sm font-bold shadow-md"
                  >
                    <FiUnlock className="w-4 h-4 text-gisc-gold-bright" />
                    <span>{authLoading ? "Verifying..." : "Unlock Console"}</span>
                  </button>
                </form>

                <p className="mt-5 text-[11px] text-gisc-ink/55 text-center">
                  Default local passcode: <code className="font-mono font-bold text-gisc-green">SCAG2027</code>{" "}
                  (set <code className="font-mono">GISC_ADMIN_PIN</code> in production).
                </p>
              </div>
            ) : (
              /* AUTHENTICATED ADMIN DASHBOARD */
              <div className="space-y-8">
                {feedback && (
                  <div className="rounded-2xl bg-gisc-green text-gisc-cream px-5 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between shadow-md">
                    <span className="inline-flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-gisc-gold-bright" />
                      {feedback}
                    </span>
                  </div>
                )}

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {[
                    { label: "Total", value: counts.total },
                    { label: "Confirmed", value: counts.confirmed },
                    { label: "Pending", value: counts.pending },
                    { label: "Div A", value: counts.divisionA },
                    { label: "Div B", value: counts.divisionB },
                    { label: "Div C", value: counts.divisionC },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/30 p-4"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-gisc-gold-muted">
                        {s.label}
                      </p>
                      <p className="mt-1 font-montserrat text-2xl font-extrabold text-gisc-green">
                        {String(s.value).padStart(2, "0")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={activeDivision}
                      onChange={(e) => setActiveDivision(e.target.value)}
                      className="rounded-full border border-gisc-green/20 bg-gisc-cream-card px-4 py-2 text-xs font-bold text-gisc-green"
                    >
                      <option value="all">All Divisions</option>
                      {DIVISIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-full border border-gisc-green/20 bg-gisc-cream-card px-4 py-2 text-xs font-bold text-gisc-green"
                    >
                      <option value="all">All Statuses</option>
                      <option value="Confirmed">Confirmed Only</option>
                      <option value="Pending">Pending Only</option>
                    </select>
                  </div>

                  <div className="relative">
                    <FiSearch className="w-4 h-4 text-gisc-green/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search name, email, pass ID..."
                      className="w-full md:w-72 rounded-full border border-gisc-green/20 bg-gisc-cream-card pl-10 pr-4 py-2 text-xs sm:text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                    />
                  </div>
                </div>

                {/* Admin Table */}
                {loading ? (
                  <div className="rounded-3xl bg-gisc-cream-card border border-gisc-green/12 p-12 text-center text-xs font-mono uppercase tracking-widest text-gisc-gold-muted">
                    Loading roster...
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="rounded-3xl bg-gisc-cream-card border border-gisc-gold/30 p-12 text-center">
                    <p className="font-montserrat text-lg font-bold text-gisc-green">
                      No registrations found
                    </p>
                    <p className="mt-1 text-xs text-gisc-ink/70">
                      Players who submit the public registration form or are
                      added manually will appear here.
                    </p>
                    <button
                      type="button"
                      onClick={openAddModal}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-gisc-green text-gisc-cream px-5 py-2.5 text-xs font-bold"
                    >
                      <FiPlus className="w-4 h-4 text-gisc-gold-bright" />
                      <span>Add First Player Manually</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-gisc-cream-card border border-gisc-gold/35 overflow-x-auto shadow-[0_14px_40px_rgba(13,59,34,0.06)]">
                    <table className="w-full min-w-[780px] text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-gisc-green text-gisc-cream font-mono text-[10px] uppercase tracking-[0.16em]">
                          <th className="py-3.5 px-4">Pass ID</th>
                          <th className="py-3.5 px-4">Player &amp; Contact</th>
                          <th className="py-3.5 px-4">Country / Rating</th>
                          <th className="py-3.5 px-4">Division</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gisc-green/10">
                        {filtered.map((p) => (
                          <tr key={p.id} className="hover:bg-gisc-cream/70">
                            <td className="py-3.5 px-4 font-mono text-xs font-bold text-gisc-gold-muted">
                              {p.passId}
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-montserrat font-bold text-gisc-green">
                                {p.fullName}
                              </p>
                              <p className="text-xs text-gisc-ink/65">
                                {p.email}
                                {p.phone ? ` · ${p.phone}` : ""}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs">
                              <p className="font-semibold text-gisc-ink">
                                {p.country}
                              </p>
                              <p className="font-mono text-gisc-green/80">
                                {p.rating !== null ? p.rating : "Unrated"}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-semibold text-gisc-green">
                              {p.division}
                            </td>
                            <td className="py-3.5 px-4">
                              <button
                                type="button"
                                onClick={() => handleToggleStatus(p)}
                                title="Click to toggle Confirmed / Pending"
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                                  p.status === "Confirmed"
                                    ? "bg-gisc-green text-gisc-gold-bright hover:bg-gisc-green-soft"
                                    : "bg-gisc-gold-bright/25 text-gisc-green-deep hover:bg-gisc-gold-bright"
                                }`}
                              >
                                <FiCheck className="w-3 h-3" />
                                {p.status}
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(p)}
                                  aria-label={`Edit ${p.fullName}`}
                                  className="w-8 h-8 rounded-full bg-gisc-green/10 hover:bg-gisc-green hover:text-gisc-cream text-gisc-green flex items-center justify-center"
                                >
                                  <FiEdit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(p)}
                                  aria-label={`Delete ${p.fullName}`}
                                  className="w-8 h-8 rounded-full bg-gisc-red/10 hover:bg-gisc-red hover:text-white text-gisc-red flex items-center justify-center"
                                >
                                  <FiTrash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {/* ADD / EDIT PLAYER MODAL */}
        {editorOpen && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-gisc-green-deep/80 backdrop-blur-sm p-4"
            onClick={() => setEditorOpen(false)}
          >
            <div
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-gisc-cream border border-gisc-gold/45 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="kente-ribbon h-1.5 w-full" />
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-montserrat text-xl font-extrabold text-gisc-green">
                    {editorMode === "add"
                      ? "Add Player Manually"
                      : "Edit Competitor Details"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="w-9 h-9 rounded-full bg-gisc-green/10 text-gisc-green flex items-center justify-center"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSaveEditor} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={formState.country}
                        onChange={(e) =>
                          setFormState({ ...formState, country: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Rating
                      </label>
                      <input
                        type="text"
                        value={formState.rating}
                        onChange={(e) =>
                          setFormState({ ...formState, rating: e.target.value })
                        }
                        placeholder="e.g. 1850"
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Division
                      </label>
                      <select
                        value={formState.division}
                        onChange={(e) =>
                          setFormState({ ...formState, division: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      >
                        {DIVISIONS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                        Status
                      </label>
                      <select
                        value={formState.status}
                        onChange={(e) =>
                          setFormState({ ...formState, status: e.target.value })
                        }
                        className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream-card px-3.5 py-2.5 text-sm"
                      >
                        <option value="Confirmed">Confirmed (Paid)</option>
                        <option value="Pending">Pending Verification</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditorOpen(false)}
                      className="rounded-full border border-gisc-green/25 px-5 py-2 text-xs font-bold text-gisc-green"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream px-6 py-2 text-xs font-bold"
                    >
                      {saving ? "Saving..." : "Save Player"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        <PortalFooter />
      </div>
    </>
  );
}

IndependenceCupAdminPage.standaloneLayout = true;

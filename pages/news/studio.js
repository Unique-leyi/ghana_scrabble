import React, { useCallback, useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiEdit2,
  FiLock,
  FiPlus,
  FiShield,
  FiTrash2,
  FiUnlock,
  FiUpload,
} from "react-icons/fi";
import Navbar from "../../src/components/Header/Navbar";
import WysiwygEditor from "../../src/components/News/WysiwygEditor";

const CATEGORIES = [
  "Championship",
  "Announcement",
  "PANASA",
  "National",
  "Youth",
];

const PRESET_COVERS = [
  { label: "Independence Cup", url: "/images/independence-cup-hero.jpg" },
  { label: "Scrabble Board", url: "/images/news/scrabble_1.png" },
  { label: "Tournament Tiles", url: "/images/news/scrabble_3.png" },
  { label: "Team Ghana", url: "/images/news/news_5.jpg" },
  { label: "PANASA Classics", url: "/images/news/news_6.jpg" },
];

const EMPTY_ARTICLE = {
  slug: "",
  title: "",
  category: "Announcement",
  author: "SCAG Media Desk",
  coverImage: "/images/news/scrabble_1.png",
  excerpt: "",
  bodyHtml: "<p></p>",
  featured: false,
};

export default function NewsStudioPage() {
  const [pin, setPin] = useState("");
  const [authPin, setAuthPin] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [articles, setArticles] = useState([]);
  const [editing, setEditing] = useState(EMPTY_ARTICLE);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const fetchArticles = useCallback(async () => {
    const res = await fetch("/api/news");
    const data = await res.json();
    if (Array.isArray(data.articles)) {
      setArticles(data.articles);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("gisc_admin_pin");
      if (saved) {
        setAuthPin(saved);
        fetchArticles();
      }
    } catch {}
  }, [fetchArticles]);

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
      fetchArticles();
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCoverUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditing((prev) => ({ ...prev, coverImage: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setError("");
    setFeedback("");
    setSaving(true);
    try {
      const isEdit = Boolean(editing.slug);
      const url = isEdit
        ? `/api/news/${encodeURIComponent(editing.slug)}`
        : "/api/news";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": authPin,
        },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save article.");
      }
      await fetchArticles();
      setFeedback(
        isEdit
          ? `Updated "${data.article.title}"`
          : `Published "${data.article.title}" live!`
      );
      if (!isEdit) {
        setEditing(EMPTY_ARTICLE);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete "${article.title}" permanently?`)) return;
    const res = await fetch(
      `/api/news/${encodeURIComponent(article.slug)}`,
      {
        method: "DELETE",
        headers: { "x-admin-pin": authPin },
      }
    );
    if (res.ok) {
      await fetchArticles();
      if (editing.slug === article.slug) setEditing(EMPTY_ARTICLE);
      setFeedback(`Deleted "${article.title}".`);
    }
  };

  return (
    <>
      <Head>
        <title>SCAG Newsroom Studio (WYSIWYG) — Ghana Scrabble Association</title>
      </Head>

      <Navbar styleName="inner_menu" />

      <div className="min-h-screen bg-gisc-cream bg-grid-cream text-gisc-ink py-12 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gisc-green hover:text-gisc-gold-muted"
              >
                <FiArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Public Newsroom</span>
              </Link>
              <h1 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-gisc-green">
                SCAG Newsroom{" "}
                <span className="font-playfair font-normal italic text-gisc-gold-muted">
                  WYSIWYG Studio
                </span>
              </h1>
            </div>

            {authPin && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(EMPTY_ARTICLE);
                    setError("");
                    setFeedback("");
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gisc-green text-gisc-cream px-5 py-2.5 font-montserrat text-xs font-bold"
                >
                  <FiPlus className="w-4 h-4 text-gisc-gold-bright" />
                  <span>New Article</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthPin("");
                    try {
                      sessionStorage.removeItem("gisc_admin_pin");
                    } catch {}
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gisc-red/40 text-gisc-red px-4 py-2.5 font-montserrat text-xs font-bold"
                >
                  <FiLock className="w-3.5 h-3.5" />
                  <span>Lock</span>
                </button>
              </div>
            )}
          </div>

          {!authPin ? (
            <div className="max-w-md mx-auto rounded-3xl bg-white border border-gisc-gold/40 p-8 shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-gisc-green text-gisc-gold-bright flex items-center justify-center">
                <FiShield className="w-6 h-6" />
              </div>
              <h2 className="mt-4 font-montserrat text-2xl font-extrabold text-gisc-green">
                Editor Passcode Required
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-gisc-ink/70">
                Sign in with the SCAG Media / Director passcode to compose,
                format, and publish news articles.
              </p>
              {authError && (
                <p className="mt-4 rounded-xl bg-gisc-red/10 text-gisc-red text-xs font-semibold px-3 py-2">
                  {authError}
                </p>
              )}
              <form onSubmit={handleUnlock} className="mt-5 space-y-4">
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream py-3 font-montserrat text-sm font-bold"
                >
                  <FiUnlock className="w-4 h-4 text-gisc-gold-bright" />
                  <span>{authLoading ? "Verifying..." : "Unlock Studio"}</span>
                </button>
              </form>
              <p className="mt-4 text-[11px] text-center text-gisc-ink/55">
                Default local passcode: <code className="font-mono font-bold">SCAG2027</code>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT: WYSIWYG COMPOSER */}
              <form
                onSubmit={handlePublish}
                className="lg:col-span-8 rounded-3xl bg-white border border-gisc-green/12 p-6 sm:p-8 shadow-md space-y-5"
              >
                {feedback && (
                  <div className="rounded-2xl bg-gisc-green text-gisc-cream px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-gisc-gold-bright" />
                    <span>{feedback}</span>
                  </div>
                )}
                {error && (
                  <div className="rounded-2xl bg-gisc-red/10 border border-gisc-red/30 text-gisc-red px-4 py-3 text-xs sm:text-sm font-semibold">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Article Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    placeholder="e.g. Ghana Announces Squad for West African Championship"
                    className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-base font-montserrat font-bold text-gisc-green focus:outline-none focus:border-gisc-gold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Category
                    </label>
                    <select
                      value={editing.category}
                      onChange={(e) =>
                        setEditing({ ...editing, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-2.5 text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Author / Credit
                    </label>
                    <input
                      type="text"
                      value={editing.author}
                      onChange={(e) =>
                        setEditing({ ...editing, author: e.target.value })
                      }
                      placeholder="SCAG Media Desk"
                      className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {/* Cover Image Selector / Upload */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Cover Image (URL, Preset, or Upload)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={editing.coverImage}
                      onChange={(e) =>
                        setEditing({ ...editing, coverImage: e.target.value })
                      }
                      placeholder="/images/news/scrabble_1.png or https://..."
                      className="flex-1 rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-2.5 text-xs sm:text-sm"
                    />
                    <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-gisc-green/10 hover:bg-gisc-green hover:text-gisc-cream text-gisc-green px-4 py-2.5 text-xs font-bold cursor-pointer shrink-0">
                      <FiUpload className="w-3.5 h-3.5" />
                      <span>Upload Cover</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESET_COVERS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() =>
                          setEditing({ ...editing, coverImage: preset.url })
                        }
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold border ${
                          editing.coverImage === preset.url
                            ? "bg-gisc-green text-gisc-gold-bright border-gisc-green"
                            : "bg-gisc-cream text-gisc-green border-gisc-green/15"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Short Summary / Excerpt (Optional — auto-generated if blank)
                  </label>
                  <textarea
                    rows={2}
                    value={editing.excerpt}
                    onChange={(e) =>
                      setEditing({ ...editing, excerpt: e.target.value })
                    }
                    placeholder="Brief 1–2 sentence summary shown on news cards..."
                    className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-2.5 text-sm"
                  />
                </div>

                {/* WYSIWYG RICH TEXT BODY */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Article Content (WYSIWYG Rich Text) *
                  </label>
                  <WysiwygEditor
                    value={editing.bodyHtml}
                    onChange={(html) =>
                      setEditing((prev) => ({ ...prev, bodyHtml: html }))
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gisc-green/10">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-gisc-green cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.featured}
                      onChange={(e) =>
                        setEditing({ ...editing, featured: e.target.checked })
                      }
                      className="accent-[#0D3B22]"
                    />
                    <span>Pin as Featured Lead Story on /news</span>
                  </label>

                  <button
                    type="submit"
                    disabled={saving || editing.title.trim().length < 3}
                    className="inline-flex items-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft disabled:opacity-45 text-gisc-cream px-6 py-3 font-montserrat text-sm font-bold shadow-md"
                  >
                    <FiCheck className="w-4 h-4 text-gisc-gold-bright" />
                    <span>
                      {saving
                        ? "Saving..."
                        : editing.slug
                        ? "Update Article"
                        : "Publish Article"}
                    </span>
                  </button>
                </div>
              </form>

              {/* RIGHT: PUBLISHED ARTICLES LIST */}
              <aside className="lg:col-span-4 rounded-3xl bg-white border border-gisc-green/12 p-5 shadow-md space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-gisc-green/10">
                  <h2 className="font-montserrat font-extrabold text-base text-gisc-green">
                    Published Stories ({articles.length})
                  </h2>
                </div>

                <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
                  {articles.map((art) => (
                    <div
                      key={art.slug}
                      className={`rounded-2xl border p-3.5 ${
                        editing.slug === art.slug
                          ? "bg-gisc-green text-gisc-cream border-gisc-gold"
                          : "bg-gisc-cream border-gisc-green/12"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            editing.slug === art.slug
                              ? "text-gisc-gold-bright"
                              : "text-gisc-gold-muted"
                          }`}
                        >
                          {art.category} {art.featured ? "· ★ Lead" : ""}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <Link
                            href={`/posts/${art.slug}`}
                            target="_blank"
                            className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center"
                            title="View Live"
                          >
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setEditing({
                                slug: art.slug,
                                title: art.title,
                                category: art.category,
                                author: art.author,
                                coverImage: art.coverImage,
                                excerpt: art.excerpt,
                                bodyHtml: art.bodyHtml,
                                featured: Boolean(art.featured),
                              });
                              setFeedback("");
                              setError("");
                            }}
                            className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center"
                            title="Edit"
                          >
                            <FiEdit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(art)}
                            className="w-7 h-7 rounded-full bg-gisc-red/15 text-gisc-red flex items-center justify-center"
                            title="Delete"
                          >
                            <FiTrash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 font-montserrat text-xs font-bold leading-snug line-clamp-2">
                        {art.title}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

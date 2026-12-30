import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import SeoHead from "../../src/components/SEO/SeoHead";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiLink,
  FiLock,
  FiPlus,
  FiShield,
  FiTrash2,
  FiUnlock,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import Navbar from "../../src/components/Header/Navbar";
import WysiwygEditor from "../../src/components/News/WysiwygEditor";
import {
  deleteArticleWithBackend,
  fetchArticlesFromBackend,
  saveArticleWithBackend,
  uploadImageWithBackend,
  verifyPinWithBackend,
} from "../../lib/backendClient";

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

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_COVER_BYTES = 5 * 1024 * 1024;

function validateSafeCoverUrl(raw) {
  const val = String(raw || "").trim();
  if (!val) return { ok: false, error: "Enter a secure HTTPS image URL." };
  if (val.startsWith("/images/")) {
    if (val.includes("..") || /\.svg(\?|$)/i.test(val)) {
      return { ok: false, error: "Unsafe local path." };
    }
    return { ok: true, value: val };
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== "https:") {
      return { ok: false, error: "Only HTTPS image links are permitted." };
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "0.0.0.0" ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith(".local") ||
      host.endsWith(".internal")
    ) {
      return {
        ok: false,
        error: "Private/local network links are blocked for security.",
      };
    }
    if (/\.svg(\?|$)/i.test(parsed.pathname)) {
      return { ok: false, error: "SVG links are blocked for XSS protection." };
    }
    return { ok: true, value: parsed.toString() };
  } catch {
    return { ok: false, error: "Please enter a valid HTTPS image URL." };
  }
}

const EMPTY_ARTICLE = {
  slug: "",
  title: "",
  category: "Announcement",
  author: "SCAG Media Desk",
  coverImage: "",
  excerpt: "",
  bodyHtml: "<p></p>",
  featured: false,
};

export default function NewsStudioPage() {
  const coverInputRef = useRef(null);

  const [pin, setPin] = useState("");
  const [authPin, setAuthPin] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [articles, setArticles] = useState([]);
  const [storiesPage, setStoriesPage] = useState(1);
  const STORIES_PER_PAGE = 4;
  const [editing, setEditing] = useState(EMPTY_ARTICLE);
  const [coverMode, setCoverMode] = useState("upload"); // upload | link | preset
  const [coverDragging, setCoverDragging] = useState(false);
  const [coverLinkInput, setCoverLinkInput] = useState("");
  const [coverError, setCoverError] = useState("");

  const [saving, setSaving] = useState(false);
  const [touched, setTouched] = useState({});
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const markTouched = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const plainBodyText = String(editing.bodyHtml || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fieldErrors = {
    title:
      editing.title.trim().length < 5
        ? "Headline must be at least 5 characters."
        : editing.title.trim().length > 140
        ? "Headline cannot exceed 140 characters."
        : /[<>]/.test(editing.title)
        ? "HTML tags (< >) are not allowed in the headline."
        : "",
    author:
      editing.author.trim().length < 2
        ? "Author / credit must be at least 2 characters."
        : editing.author.trim().length > 60
        ? "Author / credit cannot exceed 60 characters."
        : /[<>]/.test(editing.author)
        ? "HTML tags (< >) are not allowed in the author field."
        : "",
    category: !CATEGORIES.includes(editing.category)
      ? "Please choose a valid category."
      : "",
    excerpt:
      editing.excerpt.trim().length > 320
        ? "Summary / excerpt cannot exceed 320 characters."
        : /[<>]/.test(editing.excerpt)
        ? "HTML tags (< >) are not allowed in the summary."
        : "",
    bodyHtml:
      plainBodyText.length < 20
        ? `Article content needs at least 20 characters (${plainBodyText.length}/20).`
        : /<script|javascript:|vbscript:|data:text\/html|data:image\/svg\+xml/i.test(
            editing.bodyHtml
          )
        ? "Unsafe script or SVG payload detected in content."
        : "",
  };

  const isFormValid =
    !fieldErrors.title &&
    !fieldErrors.author &&
    !fieldErrors.category &&
    !fieldErrors.excerpt &&
    !fieldErrors.bodyHtml;

  const fetchArticles = useCallback(async () => {
    const fromBackend = await fetchArticlesFromBackend();
    if (fromBackend && Array.isArray(fromBackend.articles)) {
      setArticles(fromBackend.articles);
      return;
    }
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
      const result = await verifyPinWithBackend(pin);
      if (!result.ok) {
        throw new Error(result.data?.error || "Invalid passcode.");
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

  const handleCoverFile = async (file) => {
    setCoverError("");
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setCoverError(
        "Unsupported file type. Upload a JPG, PNG, WebP, or GIF image (SVG is blocked for security)."
      );
      return;
    }
    if (file.size > MAX_COVER_BYTES) {
      setCoverError("Cover image exceeds the 5MB file size limit.");
      return;
    }
    try {
      const uploaded = await uploadImageWithBackend(file, authPin);
      if (uploaded && uploaded.url) {
        setEditing((prev) => ({ ...prev, coverImage: uploaded.url }));
        return;
      }
    } catch (err) {
      setCoverError(err.message);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditing((prev) => ({ ...prev, coverImage: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyCoverLink = () => {
    setCoverError("");
    const check = validateSafeCoverUrl(coverLinkInput);
    if (!check.ok) {
      setCoverError(check.error);
      return;
    }
    setEditing((prev) => ({ ...prev, coverImage: check.value }));
    setCoverLinkInput("");
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setTouched({
      title: true,
      author: true,
      category: true,
      excerpt: true,
      bodyHtml: true,
    });
    if (!isFormValid) {
      setError("Please resolve the highlighted field errors before publishing.");
      return;
    }
    setError("");
    setFeedback("");
    setSaving(true);
    try {
      const isEdit = Boolean(editing.slug);
      const data = await saveArticleWithBackend(editing, authPin);
      await fetchArticles();
      setFeedback(
        isEdit
          ? `Updated "${data.article.title}"`
          : `Published "${data.article.title}" live!`
      );
      if (!isEdit) {
        setEditing(EMPTY_ARTICLE);
        setCoverLinkInput("");
        setTouched({});
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete "${article.title}" permanently?`)) return;
    try {
      const res = await deleteArticleWithBackend(article.slug, authPin);
      if (res.ok) {
        await fetchArticles();
        if (editing.slug === article.slug) setEditing(EMPTY_ARTICLE);
        setFeedback(`Deleted "${article.title}".`);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const totalStoryPages = Math.max(
    1,
    Math.ceil(articles.length / STORIES_PER_PAGE)
  );
  const safeStoryPage = Math.min(storiesPage, totalStoryPages);
  const paginatedArticles = articles.slice(
    (safeStoryPage - 1) * STORIES_PER_PAGE,
    safeStoryPage * STORIES_PER_PAGE
  );

  const formatShortDate = (iso) => {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "";
    }
  };

  return (
    <>
      <SeoHead
        title="SCAG Newsroom Studio (WYSIWYG) — Ghana Scrabble Association"
        description="Private SCAG editorial studio."
        path="/news/studio"
        noIndex={true}
      />

      <Navbar styleName="inner_menu" />

      <div className="min-h-screen bg-gisc-cream bg-grid-cream text-gisc-ink py-12 px-4 sm:px-8">
        <div className="max-w-[1400px] mx-auto">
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
                    setCoverError("");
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
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT: WYSIWYG COMPOSER */}
              <form
                onSubmit={handlePublish}
                className="lg:col-span-8 rounded-3xl bg-white border border-gisc-green/12 p-6 sm:p-8 shadow-md space-y-6"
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
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green">
                      Article Headline *
                    </label>
                    <span className="font-mono text-[10px] text-black/50">
                      {editing.title.trim().length} / 140
                    </span>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={140}
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    onBlur={() => markTouched("title")}
                    placeholder="e.g. Ghana Announces Squad for West African Championship"
                    className={`w-full rounded-xl border bg-gisc-cream px-4 py-3 text-base font-montserrat font-bold text-gisc-green focus:outline-none ${
                      touched.title && fieldErrors.title
                        ? "border-gisc-red focus:border-gisc-red"
                        : "border-gisc-green/20 focus:border-gisc-gold"
                    }`}
                  />
                  {touched.title && fieldErrors.title && (
                    <p className="mt-1 text-xs font-medium text-gisc-red">
                      {fieldErrors.title}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Category *
                    </label>
                    <select
                      value={editing.category}
                      onChange={(e) =>
                        setEditing({ ...editing, category: e.target.value })
                      }
                      onBlur={() => markTouched("category")}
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
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green">
                        Author / Credit *
                      </label>
                      <span className="font-mono text-[10px] text-black/50">
                        {editing.author.trim().length} / 60
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={editing.author}
                      onChange={(e) =>
                        setEditing({ ...editing, author: e.target.value })
                      }
                      onBlur={() => markTouched("author")}
                      placeholder="SCAG Media Desk"
                      className={`w-full rounded-xl border bg-gisc-cream px-4 py-2.5 text-sm focus:outline-none ${
                        touched.author && fieldErrors.author
                          ? "border-gisc-red focus:border-gisc-red"
                          : "border-gisc-green/20 focus:border-gisc-gold"
                      }`}
                    />
                    {touched.author && fieldErrors.author && (
                      <p className="mt-1 text-xs font-medium text-gisc-red">
                        {fieldErrors.author}
                      </p>
                    )}
                  </div>
                </div>

                {/* COVER IMAGE: DRAG & DROP FILE UPLOADER + PROTECTED OPTIONAL LINK */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green">
                      Cover Image
                    </label>

                    <div className="inline-flex rounded-full bg-gisc-cream border border-gisc-green/15 p-0.5 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => {
                          setCoverMode("upload");
                          setCoverError("");
                        }}
                        className={`rounded-full px-3 py-1 ${
                          coverMode === "upload"
                            ? "bg-gisc-green text-siteyellow"
                            : "text-gisc-green/75"
                        }`}
                      >
                        Upload File
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCoverMode("link");
                          setCoverError("");
                        }}
                        className={`rounded-full px-3 py-1 inline-flex items-center gap-1 ${
                          coverMode === "link"
                            ? "bg-gisc-green text-siteyellow"
                            : "text-gisc-green/75"
                        }`}
                      >
                        <FiLink className="w-3 h-3" />
                        <span>Image Link</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCoverMode("preset");
                          setCoverError("");
                        }}
                        className={`rounded-full px-3 py-1 ${
                          coverMode === "preset"
                            ? "bg-gisc-green text-siteyellow"
                            : "text-gisc-green/75"
                        }`}
                      >
                        Presets
                      </button>
                    </div>
                  </div>

                  {coverError && (
                    <div className="rounded-xl bg-gisc-red/10 border border-gisc-red/30 px-3.5 py-2 text-xs font-semibold text-gisc-red">
                      {coverError}
                    </div>
                  )}

                  {/* Live Cover Preview */}
                  {editing.coverImage && (
                    <div className="relative rounded-2xl overflow-hidden border border-gisc-gold/45 bg-black aspect-[16/8]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={editing.coverImage}
                        alt="Selected cover preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing((prev) => ({ ...prev, coverImage: "" }))
                        }
                        aria-label="Remove cover image"
                        className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 hover:bg-gisc-red text-white px-3 py-1.5 text-xs font-bold backdrop-blur-md"
                      >
                        <FiX className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  )}

                  {/* Mode 1: Drag & Drop + Select File */}
                  {coverMode === "upload" && (
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setCoverDragging(true);
                      }}
                      onDragLeave={() => setCoverDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setCoverDragging(false);
                        const file =
                          e.dataTransfer.files && e.dataTransfer.files[0];
                        handleCoverFile(file);
                      }}
                      onClick={() =>
                        coverInputRef.current && coverInputRef.current.click()
                      }
                      className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
                        coverDragging
                          ? "border-gisc-gold bg-gisc-gold/10"
                          : "border-gisc-green/25 hover:border-gisc-gold bg-gisc-cream/60"
                      }`}
                    >
                      <FiUploadCloud className="w-8 h-8 mx-auto text-gisc-green" />
                      <p className="mt-2 font-montserrat text-sm font-bold text-gisc-green">
                        Drag &amp; drop cover photo here, or click to select
                        file
                      </p>
                      <p className="mt-1 text-[11px] text-black/60 inline-flex items-center gap-1">
                        <FiShield className="w-3.5 h-3.5 text-gisc-gold-muted" />
                        JPG, PNG, WebP, or GIF up to 5MB (SVG &amp; scripts
                        blocked)
                      </p>
                      <input
                        ref={coverInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) => {
                          handleCoverFile(e.target.files && e.target.files[0]);
                          e.target.value = "";
                        }}
                        className="hidden"
                      />
                    </div>
                  )}

                  {/* Mode 2: Protected Safe HTTPS Image Link */}
                  {coverMode === "link" && (
                    <div className="rounded-2xl bg-gisc-cream/70 border border-gisc-green/15 p-4 space-y-2.5">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          value={coverLinkInput}
                          onChange={(e) => setCoverLinkInput(e.target.value)}
                          placeholder="https://example.com/tournament-photo.jpg"
                          className="flex-1 rounded-xl border border-gisc-green/20 bg-white px-4 py-2.5 text-xs sm:text-sm"
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoverLink}
                          className="rounded-xl bg-gisc-green hover:bg-gisc-green-soft text-white px-5 py-2.5 font-montserrat text-xs font-bold shrink-0"
                        >
                          Use Link
                        </button>
                      </div>
                      <p className="text-[11px] text-black/60 flex items-center gap-1.5">
                        <FiShield className="w-3.5 h-3.5 text-gisc-green shrink-0" />
                        Protected against malicious links: HTTPS only, blocks
                        SVG, javascript:, and private/internal network URLs.
                      </p>
                    </div>
                  )}

                  {/* Mode 3: SCAG Presets */}
                  {coverMode === "preset" && (
                    <div className="flex flex-wrap gap-2">
                      {PRESET_COVERS.map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() =>
                            setEditing({ ...editing, coverImage: preset.url })
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border ${
                            editing.coverImage === preset.url
                              ? "bg-gisc-green text-gisc-gold-bright border-gisc-green"
                              : "bg-gisc-cream text-gisc-green border-gisc-green/15 hover:border-gisc-gold"
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green">
                      Short Summary / Excerpt (Optional — auto-generated if
                      blank)
                    </label>
                    <span className="font-mono text-[10px] text-black/50">
                      {editing.excerpt.trim().length} / 320
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    maxLength={320}
                    value={editing.excerpt}
                    onChange={(e) =>
                      setEditing({ ...editing, excerpt: e.target.value })
                    }
                    onBlur={() => markTouched("excerpt")}
                    placeholder="Write a clear 2–3 sentence summary shown on news cards and article previews..."
                    className={`w-full min-h-[136px] rounded-xl border bg-gisc-cream px-4 py-3 text-sm leading-relaxed focus:outline-none ${
                      touched.excerpt && fieldErrors.excerpt
                        ? "border-gisc-red focus:border-gisc-red"
                        : "border-gisc-green/20 focus:border-gisc-gold"
                    }`}
                  />
                  {touched.excerpt && fieldErrors.excerpt && (
                    <p className="mt-1 text-xs font-medium text-gisc-red">
                      {fieldErrors.excerpt}
                    </p>
                  )}
                </div>

                {/* WYSIWYG RICH TEXT BODY */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green">
                      Article Content (WYSIWYG — click “Attach Image(s)” to add
                      captioned photos to paragraphs) *
                    </label>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        plainBodyText.length >= 20
                          ? "text-gisc-green"
                          : "text-gisc-gold-muted"
                      }`}
                    >
                      {plainBodyText.length} chars
                    </span>
                  </div>
                  <WysiwygEditor
                    value={editing.bodyHtml}
                    onChange={(html) => {
                      markTouched("bodyHtml");
                      setEditing((prev) => ({ ...prev, bodyHtml: html }));
                    }}
                  />
                  {touched.bodyHtml && fieldErrors.bodyHtml && (
                    <p className="mt-1.5 text-xs font-medium text-gisc-red">
                      {fieldErrors.bodyHtml}
                    </p>
                  )}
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
                    disabled={saving || !isFormValid}
                    className="inline-flex items-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft disabled:opacity-45 disabled:cursor-not-allowed text-gisc-cream px-6 py-3 font-montserrat text-sm font-bold shadow-md"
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

              {/* RIGHT: PUBLISHED ARTICLES LIST (4 PER PAGE WITH PAGINATION) */}
              <aside className="lg:col-span-4 rounded-3xl bg-white border border-gisc-green/12 p-6 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-gisc-green/10">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                        Newsroom Archive
                      </p>
                      <h2 className="mt-0.5 font-montserrat font-extrabold text-lg text-gisc-green">
                        Published Stories ({articles.length})
                      </h2>
                    </div>
                    <span className="rounded-full bg-gisc-cream border border-gisc-gold/40 px-3 py-1 font-mono text-[10px] font-bold text-gisc-green">
                      Page {safeStoryPage}/{totalStoryPages}
                    </span>
                  </div>

                  {paginatedArticles.length === 0 ? (
                    <div className="py-12 text-center text-xs text-black/55">
                      No published stories yet.
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3.5">
                      {paginatedArticles.map((art) => {
                        const isSelected = editing.slug === art.slug;
                        return (
                          <article
                            key={art.slug}
                            className={`group rounded-2xl border p-3.5 transition-all duration-200 ${
                              isSelected
                                ? "bg-gisc-green text-gisc-cream border-gisc-gold shadow-lg"
                                : "bg-gisc-cream/70 hover:bg-gisc-cream text-gisc-ink border-gisc-green/12 hover:border-gisc-gold/60"
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              {/* Cover Thumbnail */}
                              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-black/10 bg-black/5">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={
                                    art.coverImage ||
                                    "/images/news/scrabble_1.png"
                                  }
                                  alt={art.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>

                              {/* Story Meta & Title */}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                                      isSelected
                                        ? "bg-siteyellow text-black"
                                        : "bg-gisc-green/10 text-gisc-green"
                                    }`}
                                  >
                                    {art.category}
                                  </span>
                                  {art.featured && (
                                    <span
                                      className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                                        isSelected
                                          ? "bg-white/15 text-siteyellow"
                                          : "bg-gisc-gold/20 text-gisc-green"
                                      }`}
                                    >
                                      ★ Lead
                                    </span>
                                  )}
                                </div>

                                <h3
                                  className={`mt-1.5 font-montserrat text-xs sm:text-[13px] font-extrabold leading-snug line-clamp-2 ${
                                    isSelected
                                      ? "text-white"
                                      : "text-gisc-green"
                                  }`}
                                >
                                  {art.title}
                                </h3>

                                <p
                                  className={`mt-1 text-[10px] inline-flex items-center gap-1 ${
                                    isSelected
                                      ? "text-white/70"
                                      : "text-black/55"
                                  }`}
                                >
                                  <FiCalendar className="w-3 h-3" />
                                  <span>{formatShortDate(art.publishedAt)}</span>
                                  {art.readTime && (
                                    <span>· {art.readTime}</span>
                                  )}
                                </p>
                              </div>
                            </div>

                            {/* Card Action Row */}
                            <div
                              className={`mt-3 pt-2.5 border-t flex items-center justify-between gap-2 ${
                                isSelected
                                  ? "border-white/15"
                                  : "border-gisc-green/10"
                              }`}
                            >
                              <Link
                                href={`/posts/${art.slug}`}
                                target="_blank"
                                className={`inline-flex items-center gap-1 font-montserrat text-[11px] font-bold ${
                                  isSelected
                                    ? "text-siteyellow hover:underline"
                                    : "text-gisc-green hover:text-gisc-gold-muted"
                                }`}
                              >
                                <span>View Live</span>
                                <FiArrowUpRight className="w-3.5 h-3.5" />
                              </Link>

                              <div className="flex items-center gap-1.5">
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
                                    setTouched({});
                                    setFeedback("");
                                    setError("");
                                    setCoverError("");
                                  }}
                                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                                    isSelected
                                      ? "bg-white/15 hover:bg-siteyellow hover:text-black text-white"
                                      : "bg-white hover:bg-gisc-green hover:text-white text-gisc-green border border-gisc-green/15"
                                  }`}
                                >
                                  <FiEdit2 className="w-3 h-3" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(art)}
                                  aria-label={`Delete ${art.title}`}
                                  className="w-7 h-7 rounded-full bg-gisc-red/15 hover:bg-gisc-red text-gisc-red hover:text-white flex items-center justify-center"
                                  title="Delete"
                                >
                                  <FiTrash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Previous / Next Pagination Controls (4 per page) */}
                {articles.length > STORIES_PER_PAGE && (
                  <div className="mt-6 pt-4 border-t border-gisc-green/12 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setStoriesPage((p) => Math.max(1, p - 1))
                      }
                      disabled={safeStoryPage <= 1}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gisc-green/20 hover:border-gisc-green hover:bg-gisc-green hover:text-white disabled:opacity-40 disabled:cursor-not-allowed text-gisc-green px-4 py-2 font-montserrat text-xs font-bold"
                    >
                      <FiChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>

                    <span className="font-mono text-[11px] font-bold text-gisc-gold-muted">
                      {safeStoryPage} / {totalStoryPages}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setStoriesPage((p) =>
                          Math.min(totalStoryPages, p + 1)
                        )
                      }
                      disabled={safeStoryPage >= totalStoryPages}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gisc-green/20 hover:border-gisc-green hover:bg-gisc-green hover:text-white disabled:opacity-40 disabled:cursor-not-allowed text-gisc-green px-4 py-2 font-montserrat text-xs font-bold"
                    >
                      <span>Next</span>
                      <FiChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </aside>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

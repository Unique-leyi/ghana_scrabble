import { useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiChevronRight,
  FiClock,
  FiLink2,
  FiUser,
} from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import Post from "../Blog/Post";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function NewsPage({ article, related = [] }) {
  const [copied, setCopied] = useState(false);

  if (!article) {
    return (
      <section className="min-h-[60vh] bg-gisc-cream flex flex-col items-center justify-center px-5 text-center py-20">
        <h1 className="font-montserrat text-3xl font-extrabold text-gisc-green">
          Article Not Found
        </h1>
        <p className="mt-2 text-sm text-black/70">
          This story may have been moved or removed.
        </p>
        <Link
          href="/news"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-black text-white px-6 py-3 font-montserrat text-sm font-bold"
        >
          <FiArrowLeft className="w-4 h-4 text-siteyellow" />
          <span>Back to Newsroom</span>
        </Link>
      </section>
    );
  }

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gisc-cream bg-grid-cream pb-24">
      {/* Article Editorial Header */}
      <section className="relative bg-black bg-grid-forest text-white pt-12 pb-28 sm:pt-16 sm:pb-36 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/60 font-medium">
            <Link href="/" className="hover:text-siteyellow">
              Home
            </Link>
            <FiChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link href="/news" className="hover:text-siteyellow">
              News
            </Link>
            <FiChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="text-siteyellow">{article.category}</span>
          </div>

          <span className="mt-6 inline-block rounded-full bg-siteyellow text-black px-3.5 py-1 font-montserrat text-[11px] font-extrabold uppercase tracking-[0.18em]">
            {article.category || "SCAG News"}
          </span>

          <h1 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-white">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-white/75">
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <FiUser className="w-4 h-4 text-siteyellow" />
              {article.author || "SCAG Media Desk"}
            </span>
            <span className="inline-flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-siteyellow" />
              {formatDate(article.publishedAt)}
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-2">
                <FiClock className="w-4 h-4 text-siteyellow" />
                {article.readTime}
              </span>
            )}
          </div>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      {/* Overlapping Cover Image + Rich WYSIWYG Body */}
      <article className="max-w-4xl mx-auto px-5 sm:px-8 -mt-20 sm:-mt-28 relative z-10">
        {/* Hero Cover */}
        <div className="rounded-3xl overflow-hidden border-4 border-gisc-cream shadow-2xl bg-black aspect-[16/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.coverImage || "/images/news/scrabble_1.png"}
            alt={article.title}
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackApplied) return;
              e.currentTarget.dataset.fallbackApplied = "1";
              e.currentTarget.src = "/images/news/scrabble_1.png";
            }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Rich WYSIWYG Content Card */}
        <div className="mt-8 rounded-3xl bg-white border border-black/10 p-7 sm:p-12 shadow-[0_14px_45px_rgba(0,0,0,0.06)]">
          <div
            className="scag-prose"
            dangerouslySetInnerHTML={{ __html: article.bodyHtml || "" }}
          />

          {/* Author Credit & Share Footer */}
          <div className="mt-12 pt-7 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                Published By
              </p>
              <p className="mt-1 font-montserrat font-extrabold text-base text-gisc-green">
                {article.author || "SCAG Media Desk"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-full bg-gisc-cream hover:bg-gisc-green hover:text-white border border-black/10 px-4 py-2 text-xs font-bold text-black"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-gisc-gold-muted" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <FiLink2 className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  article.title
                )}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-9 h-9 rounded-full bg-black text-white hover:bg-siteyellow hover:text-black flex items-center justify-center"
              >
                <FaTwitter className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-9 h-9 rounded-full bg-black text-white hover:bg-siteyellow hover:text-black flex items-center justify-center"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${article.title} ${shareUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-9 h-9 rounded-full bg-black text-white hover:bg-siteyellow hover:text-black flex items-center justify-center"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Back to News Button */}
        <div className="mt-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2.5 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-4 pr-6 py-2.5 font-montserrat text-xs sm:text-sm font-bold group shadow-md"
          >
            <span className="w-7 h-7 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
              <FiArrowLeft className="w-3.5 h-3.5" />
            </span>
            <span>Back to All News</span>
          </Link>
        </div>
      </article>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 mt-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                Keep Reading
              </p>
              <h2 className="mt-1 font-montserrat text-2xl sm:text-3xl font-extrabold text-black">
                More from SCAG Newsroom
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Post key={item.slug} {...item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default NewsPage;

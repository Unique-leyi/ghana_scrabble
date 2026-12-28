import React, { useEffect, useRef, useState } from "react";
import {
  FiBold,
  FiCode,
  FiEye,
  FiImage,
  FiItalic,
  FiLink,
  FiList,
  FiPlus,
  FiRotateCcw,
  FiShield,
  FiTrash2,
  FiUnderline,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

function validateSafeUrl(raw) {
  const val = String(raw || "").trim();
  if (!val) return { ok: false, error: "Please enter an image URL." };
  if (val.startsWith("/images/")) {
    if (val.includes("..") || /\.svg(\?|$)/i.test(val)) {
      return { ok: false, error: "Unsafe local image path." };
    }
    return { ok: true, value: val };
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== "https:") {
      return { ok: false, error: "Only secure HTTPS image links are allowed." };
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
        error: "Private or local network image links are blocked for security.",
      };
    }
    if (/\.svg(\?|$)/i.test(parsed.pathname)) {
      return {
        ok: false,
        error: "SVG image links are blocked for XSS protection.",
      };
    }
    return { ok: true, value: parsed.toString() };
  } catch {
    return { ok: false, error: "Please enter a valid HTTPS image URL." };
  }
}

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function WysiwygEditor({ value, onChange, placeholder }) {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const savedRangeRef = useRef(null);

  const [mode, setMode] = useState("edit"); // edit | preview | html
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageTab, setImageTab] = useState("upload"); // upload | link
  const [dragging, setDragging] = useState(false);
  const [pendingImages, setPendingImages] = useState([]);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkCaption, setLinkCaption] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    if (mode === "edit" && editorRef.current) {
      if (editorRef.current.innerHTML !== (value || "")) {
        editorRef.current.innerHTML = value || "";
      }
    }
  }, [value, mode]);

  const saveSelection = () => {
    if (typeof window === "undefined") return;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current) {
      const range = sel.getRangeAt(0);
      if (editorRef.current.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
      }
    }
  };

  const restoreSelection = () => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const sel = window.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const exec = (cmd, arg = null) => {
    if (mode !== "edit") setMode("edit");
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(cmd, false, arg);
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = () => {
    const raw = window.prompt("Enter link URL (https://... or /path):");
    if (!raw) return;
    const trimmed = raw.trim();
    const isSafeLink =
      /^https?:\/\//i.test(trimmed) ||
      trimmed.startsWith("/") ||
      /^mailto:/i.test(trimmed);
    if (!isSafeLink) {
      window.alert("Only safe http(s), mailto, or relative links are allowed.");
      return;
    }
    exec("createLink", trimmed);
  };

  const openImageModal = () => {
    saveSelection();
    setImageError("");
    setPendingImages([]);
    setLinkUrl("");
    setLinkCaption("");
    setImageTab("upload");
    setImageModalOpen(true);
  };

  const processFiles = (fileList) => {
    setImageError("");
    const files = Array.from(fileList || []);
    if (!files.length) return;

    files.forEach((file) => {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setImageError(
          `Blocked "${file.name}": only JPG, PNG, WebP, or GIF images are allowed (SVG is disabled for security).`
        );
        return;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        setImageError(`"${file.name}" exceeds the 5MB per-image limit.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPendingImages((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              src: reader.result,
              caption: "",
              name: file.name,
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddLinkImage = () => {
    setImageError("");
    const check = validateSafeUrl(linkUrl);
    if (!check.ok) {
      setImageError(check.error);
      return;
    }
    setPendingImages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src: check.value,
        caption: linkCaption.trim(),
        name: check.value,
      },
    ]);
    setLinkUrl("");
    setLinkCaption("");
  };

  const handleInsertFigures = () => {
    if (!pendingImages.length) return;

    const figuresHtml = pendingImages
      .map((item) => {
        const safeSrc = escapeHtmlAttr(item.src);
        const safeCaption = escapeHtmlAttr(item.caption.trim());
        const altText = safeCaption || "SCAG article photo";
        return `<figure><img src="${safeSrc}" alt="${altText}" />${
          safeCaption ? `<figcaption>${safeCaption}</figcaption>` : ""
        }</figure><p><br/></p>`;
      })
      .join("");

    if (mode !== "edit") {
      onChange(`${value || ""}${figuresHtml}`);
    } else if (editorRef.current) {
      restoreSelection();
      const inserted = document.execCommand("insertHTML", false, figuresHtml);
      if (!inserted) {
        editorRef.current.innerHTML = `${editorRef.current.innerHTML}${figuresHtml}`;
      }
      onChange(editorRef.current.innerHTML);
    }

    setPendingImages([]);
    setImageModalOpen(false);
  };

  const ToolbarBtn = ({ onClick, label, children, active = false }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      title={label}
      aria-label={label}
      className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 border ${
        active
          ? "bg-gisc-green text-gisc-gold-bright border-gisc-green"
          : "bg-white hover:bg-gisc-cream text-gisc-green border-gisc-green/15"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="rounded-2xl border border-gisc-green/20 bg-white overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="bg-gisc-cream border-b border-gisc-green/15 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <ToolbarBtn onClick={() => exec("formatBlock", "<h2>")} label="Heading 2">
            H2
          </ToolbarBtn>
          <ToolbarBtn onClick={() => exec("formatBlock", "<h3>")} label="Heading 3">
            H3
          </ToolbarBtn>
          <ToolbarBtn onClick={() => exec("formatBlock", "<p>")} label="Paragraph">
            P
          </ToolbarBtn>

          <span className="h-5 w-px bg-gisc-green/15 mx-1" />

          <ToolbarBtn onClick={() => exec("bold")} label="Bold">
            <FiBold className="w-3.5 h-3.5" />
          </ToolbarBtn>
          <ToolbarBtn onClick={() => exec("italic")} label="Italic">
            <FiItalic className="w-3.5 h-3.5" />
          </ToolbarBtn>
          <ToolbarBtn onClick={() => exec("underline")} label="Underline">
            <FiUnderline className="w-3.5 h-3.5" />
          </ToolbarBtn>

          <span className="h-5 w-px bg-gisc-green/15 mx-1" />

          <ToolbarBtn
            onClick={() => exec("formatBlock", "<blockquote>")}
            label="Blockquote"
          >
            “ ”
          </ToolbarBtn>
          <ToolbarBtn
            onClick={() => exec("insertUnorderedList")}
            label="Bullet List"
          >
            <FiList className="w-3.5 h-3.5" />
          </ToolbarBtn>
          <ToolbarBtn
            onClick={() => exec("insertOrderedList")}
            label="Numbered List"
          >
            1.
          </ToolbarBtn>

          <span className="h-5 w-px bg-gisc-green/15 mx-1" />

          <ToolbarBtn onClick={handleInsertLink} label="Insert Link">
            <FiLink className="w-3.5 h-3.5" />
          </ToolbarBtn>

          <ToolbarBtn
            onClick={openImageModal}
            label="Attach Image(s) with Caption"
            active={imageModalOpen}
          >
            <FiImage className="w-3.5 h-3.5" />
            <span>Attach Image(s)</span>
          </ToolbarBtn>

          <ToolbarBtn
            onClick={() => exec("removeFormat")}
            label="Clear Formatting"
          >
            <FiRotateCcw className="w-3.5 h-3.5" />
          </ToolbarBtn>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 bg-white rounded-lg p-0.5 border border-gisc-green/15">
          <button
            type="button"
            onClick={() => setMode("edit")}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
              mode === "edit"
                ? "bg-gisc-green text-gisc-gold-bright"
                : "text-gisc-green/70 hover:text-gisc-green"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1 ${
              mode === "preview"
                ? "bg-gisc-green text-gisc-gold-bright"
                : "text-gisc-green/70 hover:text-gisc-green"
            }`}
          >
            <FiEye className="w-3 h-3" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setMode("html")}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1 ${
              mode === "html"
                ? "bg-gisc-green text-gisc-gold-bright"
                : "text-gisc-green/70 hover:text-gisc-green"
            }`}
          >
            <FiCode className="w-3 h-3" />
            HTML
          </button>
        </div>
      </div>

      {/* Editor Surface */}
      {mode === "edit" && (
        <div className="relative">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onMouseUp={saveSelection}
            onKeyUp={saveSelection}
            onInput={(e) => onChange(e.currentTarget.innerHTML)}
            data-placeholder={
              placeholder || "Start writing your SCAG news story here..."
            }
            className="scag-prose min-h-[300px] max-h-[540px] overflow-y-auto px-5 py-4 focus:outline-none !transition-none"
          />
        </div>
      )}

      {mode === "preview" && (
        <div className="min-h-[300px] max-h-[540px] overflow-y-auto px-6 py-5 bg-gisc-cream/40">
          {value ? (
            <div
              className="scag-prose"
              dangerouslySetInnerHTML={{ __html: value }}
            />
          ) : (
            <p className="text-sm text-gisc-ink/50 italic">
              Nothing to preview yet.
            </p>
          )}
        </div>
      )}

      {mode === "html" && (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={12}
          className="w-full min-h-[300px] p-4 font-mono text-xs bg-gisc-green-deep text-gisc-cream focus:outline-none"
        />
      )}

      {/* ATTACH IMAGE(S) WITH CAPTION MODAL */}
      {imageModalOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setImageModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Attach images with captions"
        >
          <div
            className="w-full max-w-xl max-h-[90vh] rounded-3xl bg-gisc-cream border border-gisc-gold/50 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="kente-ribbon h-1.5 w-full shrink-0" />

            <div className="px-6 py-4 bg-gisc-green-deep text-white flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                  Paragraph Media Attachment
                </p>
                <h4 className="font-montserrat text-lg font-extrabold">
                  Attach Image(s) &amp; Captions
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-siteyellow hover:text-black flex items-center justify-center"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Upload vs Safe Link Tabs */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="inline-flex rounded-full bg-white border border-gisc-green/15 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setImageTab("upload");
                      setImageError("");
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-montserrat font-bold ${
                      imageTab === "upload"
                        ? "bg-gisc-green text-siteyellow"
                        : "text-gisc-green/75"
                    }`}
                  >
                    Upload Files
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageTab("link");
                      setImageError("");
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-montserrat font-bold ${
                      imageTab === "link"
                        ? "bg-gisc-green text-siteyellow"
                        : "text-gisc-green/75"
                    }`}
                  >
                    Safe Image Link
                  </button>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gisc-green/75">
                  <FiShield className="w-3.5 h-3.5 text-gisc-gold-muted" />
                  JPG/PNG/WebP/GIF only · Max 5MB
                </span>
              </div>

              {imageError && (
                <div className="rounded-xl bg-gisc-red/10 border border-gisc-red/30 px-3.5 py-2.5 text-xs font-semibold text-gisc-red">
                  {imageError}
                </div>
              )}

              {imageTab === "upload" ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    processFiles(e.dataTransfer.files);
                  }}
                  onClick={() =>
                    fileInputRef.current && fileInputRef.current.click()
                  }
                  className={`rounded-2xl border-2 border-dashed p-7 text-center cursor-pointer transition-colors ${
                    dragging
                      ? "border-gisc-gold bg-gisc-gold/10"
                      : "border-gisc-green/25 hover:border-gisc-gold bg-white"
                  }`}
                >
                  <FiUploadCloud className="w-9 h-9 mx-auto text-gisc-green" />
                  <p className="mt-2 font-montserrat text-sm font-bold text-gisc-green">
                    Drag &amp; drop one or more photos here
                  </p>
                  <p className="mt-1 text-xs text-black/60">
                    or click to select files from your computer
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    onChange={(e) => {
                      processFiles(e.target.files);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="rounded-2xl bg-white border border-gisc-green/15 p-4 space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                      Secure HTTPS Image URL *
                    </label>
                    <input
                      type="url"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="https://example.com/photo.jpg"
                      className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-3.5 py-2.5 text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gisc-green mb-1">
                      Image Caption (Optional)
                    </label>
                    <input
                      type="text"
                      value={linkCaption}
                      onChange={(e) => setLinkCaption(e.target.value)}
                      placeholder="e.g. Players competing during Round 5 in Accra"
                      className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-3.5 py-2.5 text-xs sm:text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddLinkImage}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gisc-green text-white px-4 py-2 text-xs font-bold"
                  >
                    <FiPlus className="w-3.5 h-3.5 text-siteyellow" />
                    <span>Add to Queue</span>
                  </button>
                </div>
              )}

              {/* Queued Images with Editable Captions */}
              {pendingImages.length > 0 && (
                <div className="space-y-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                    Ready to Insert ({pendingImages.length}) — Add Captions Below
                  </p>
                  {pendingImages.map((img) => (
                    <div
                      key={img.id}
                      className="rounded-2xl bg-white border border-gisc-green/15 p-3 flex items-start gap-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.caption || "Preview"}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-black/10"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-mono text-black/55 truncate">
                          {img.name}
                        </p>
                        <input
                          type="text"
                          value={img.caption}
                          onChange={(e) =>
                            setPendingImages((prev) =>
                              prev.map((p) =>
                                p.id === img.id
                                  ? { ...p, caption: e.target.value }
                                  : p
                              )
                            )
                          }
                          placeholder="Add a caption for this photo (optional)..."
                          className="mt-1.5 w-full rounded-lg border border-gisc-green/20 bg-gisc-cream px-3 py-1.5 text-xs text-gisc-ink focus:outline-none focus:border-gisc-gold"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingImages((prev) =>
                            prev.filter((p) => p.id !== img.id)
                          )
                        }
                        aria-label="Remove image"
                        className="w-8 h-8 rounded-full bg-gisc-red/10 hover:bg-gisc-red hover:text-white text-gisc-red flex items-center justify-center shrink-0"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-white border-t border-gisc-green/12 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="rounded-full border border-gisc-green/25 px-4 py-2 text-xs font-bold text-gisc-green"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={pendingImages.length === 0}
                onClick={handleInsertFigures}
                className="rounded-full bg-gisc-green hover:bg-gisc-green-soft disabled:opacity-45 disabled:cursor-not-allowed text-white px-5 py-2.5 font-montserrat text-xs font-bold shadow-md"
              >
                Insert {pendingImages.length || ""}{" "}
                {pendingImages.length === 1 ? "Image" : "Images"} into Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

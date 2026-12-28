import React, { useEffect, useRef, useState } from "react";
import {
  FiBold,
  FiCode,
  FiEye,
  FiImage,
  FiItalic,
  FiLink,
  FiList,
  FiRotateCcw,
  FiUnderline,
} from "react-icons/fi";

export default function WysiwygEditor({ value, onChange, placeholder }) {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [mode, setMode] = useState("edit"); // edit | preview | html

  useEffect(() => {
    if (mode === "edit" && editorRef.current) {
      if (editorRef.current.innerHTML !== (value || "")) {
        editorRef.current.innerHTML = value || "";
      }
    }
  }, [value, mode]);

  const exec = (cmd, arg = null) => {
    if (mode !== "edit") setMode("edit");
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(cmd, false, arg);
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = () => {
    const url = window.prompt("Enter link URL (https://...):");
    if (!url) return;
    exec("createLink", url.trim());
  };

  const handleInsertImageUrl = () => {
    const url = window.prompt(
      "Enter image URL (e.g. /images/news/scrabble_1.png or https://...):"
    );
    if (!url) return;
    exec("insertImage", url.trim());
  };

  const handleInlineImageFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        exec("insertImage", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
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
          <ToolbarBtn onClick={handleInsertImageUrl} label="Insert Image URL">
            <FiImage className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">URL</span>
          </ToolbarBtn>
          <ToolbarBtn
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
            label="Upload Inline Image"
          >
            <FiImage className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Upload</span>
          </ToolbarBtn>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleInlineImageFile}
            className="hidden"
          />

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
            onInput={(e) => onChange(e.currentTarget.innerHTML)}
            data-placeholder={
              placeholder || "Start writing your SCAG news story here..."
            }
            className="scag-prose min-h-[280px] max-h-[520px] overflow-y-auto px-5 py-4 focus:outline-none !transition-none"
          />
        </div>
      )}

      {mode === "preview" && (
        <div className="min-h-[280px] max-h-[520px] overflow-y-auto px-6 py-5 bg-gisc-cream/40">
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
          className="w-full min-h-[280px] p-4 font-mono text-xs bg-gisc-green-deep text-gisc-cream focus:outline-none"
        />
      )}
    </div>
  );
}

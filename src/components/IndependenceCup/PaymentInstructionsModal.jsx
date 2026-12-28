import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiCreditCard,
  FiGlobe,
  FiSend,
  FiX,
} from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";

const PAYMENT_TABS = [
  { id: "ghana-wire", label: "Ghana Wire (SWIFT)" },
  { id: "us-domestic", label: "US Domestic Wire" },
  { id: "us-intl", label: "US International Wire" },
  { id: "zelle", label: "Pay via Zelle" },
];

function CopyRow({ label, value, mono = false, copiedKey, onCopy, id }) {
  const isCopied = copiedKey === id;
  return (
    <div className="flex items-start justify-between gap-3 py-2.5 border-b border-gisc-green/10 last:border-b-0">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gisc-gold-muted">
          {label}
        </p>
        <p
          className={`mt-0.5 text-xs sm:text-sm font-semibold text-gisc-green break-words ${
            mono ? "font-mono tracking-wide" : ""
          }`}
        >
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onCopy(id, value)}
        aria-label={`Copy ${label}`}
        className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold border ${
          isCopied
            ? "bg-gisc-green text-gisc-gold-bright border-gisc-green"
            : "bg-gisc-cream hover:bg-gisc-green/10 text-gisc-green border-gisc-green/20"
        }`}
      >
        {isCopied ? (
          <>
            <FiCheck className="w-3 h-3" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <FiCopy className="w-3 h-3" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

export default function PaymentInstructionsModal({
  isOpen,
  onClose,
  participant,
}) {
  const [activeTab, setActiveTab] = useState("ghana-wire");
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !participant) return null;

  const handleCopy = (key, text) => {
    if (navigator && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gisc-green-deep/80 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Registration Complete and Payment Instructions"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] rounded-3xl bg-gisc-cream border border-gisc-gold/50 shadow-2xl text-gisc-ink flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Kente Ribbon */}
        <div className="kente-ribbon h-1.5 w-full shrink-0" />

        {/* Modal Header */}
        <div className="px-5 sm:px-7 pt-5 pb-4 bg-gisc-green-deep text-gisc-cream flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center shrink-0 mt-0.5">
              <FiCheck className="w-5 h-5 stroke-[3]" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-bright">
                Registration Recorded · {participant.passId}
              </p>
              <h3 className="mt-0.5 font-montserrat text-lg sm:text-2xl font-extrabold text-gisc-cream leading-tight">
                Complete Your $200 USD Payment
              </h3>
              <p className="text-xs text-gisc-cream/75 mt-0.5">
                {participant.fullName} · {participant.division}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-gisc-gold-bright hover:text-gisc-green-deep text-gisc-cream flex items-center justify-center shrink-0"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Payment Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
          {/* Reference Callout */}
          <div className="rounded-2xl bg-gisc-gold-bright/15 border border-gisc-gold/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-gisc-green-deep">
              <IoTicketOutline className="w-4 h-4 shrink-0" />
              <span>
                Include reference{" "}
                <strong className="font-mono">
                  {participant.passId} – {participant.fullName}
                </strong>{" "}
                when sending your <strong>$200 USD</strong> fee.
              </span>
            </div>
          </div>

          {/* Payment Method Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {PAYMENT_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-montserrat font-bold border ${
                    active
                      ? "bg-gisc-green text-gisc-cream border-gisc-green shadow-sm"
                      : "bg-gisc-cream-card text-gisc-green border-gisc-green/15 hover:border-gisc-gold"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: GHANA WIRE (SWIFT) */}
          {activeTab === "ghana-wire" && (
            <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
              <div className="flex items-center gap-2 pb-3 mb-2 border-b border-gisc-green/12">
                <FiGlobe className="w-4 h-4 text-gisc-gold-muted" />
                <h4 className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                  1. Ghana Wire Incoming Instruction (SWIFT)
                </h4>
              </div>
              <p className="text-xs text-gisc-ink/70 mb-3">
                Account details — sending money by Swift (USD only).
              </p>
              <CopyRow
                id="gh-bank"
                label="Bank Name"
                value="Access Bank Ghana"
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
              <CopyRow
                id="gh-acc-name"
                label="Account Name"
                value="Scrabble Association of Ghana"
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
              <CopyRow
                id="gh-acc-num"
                label="Account Number (USD)"
                value="1032000006162"
                mono
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
              <CopyRow
                id="gh-branch"
                label="Branch Address"
                value="Airport Iris Branch"
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
              <CopyRow
                id="gh-swift"
                label="SWIFT Code"
                value="ABNGGHAC"
                mono
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
              <CopyRow
                id="gh-addr"
                label="SCAG Address"
                value="11 PIKE STREET, EAST AIRPORT, TSEADDO ROUNDABOUT, EAST AIRPORT, GREATER ACCRA REGION"
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
            </div>
          )}

          {/* TAB 2: US DOMESTIC WIRE */}
          {activeTab === "us-domestic" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
                <div className="flex items-center gap-2 pb-3 mb-2 border-b border-gisc-green/12">
                  <FiCreditCard className="w-4 h-4 text-gisc-gold-muted" />
                  <h4 className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                    2. US Domestic Incoming Wire — Wire To
                  </h4>
                </div>
                <CopyRow
                  id="usd-bank"
                  label="Bank's Name"
                  value="Southern First Bank"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-bank-addr"
                  label="Bank's Address"
                  value="100 South Elm Street Suite 100"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-bank-city"
                  label="City / State / Zip"
                  value="Greensboro NC 27401"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-aba"
                  label="ABA or Routing No"
                  value="053208011"
                  mono
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
              </div>

              <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
                <h4 className="font-montserrat font-extrabold text-xs uppercase tracking-[0.16em] text-gisc-gold-muted pb-2.5 mb-2 border-b border-gisc-green/12">
                  Credit to Beneficiary
                </h4>
                <CopyRow
                  id="usd-ben-name"
                  label="Account Name"
                  value="Adamu Haruna DBA Scrabble Association of Ghana"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-ben-addr"
                  label="Account Address"
                  value="6409 New Bailey Trl"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-ben-city"
                  label="City / State / Zip"
                  value="Greensboro NC 27455"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usd-ben-num"
                  label="Account Number"
                  value="0001639632"
                  mono
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
              </div>
            </div>
          )}

          {/* TAB 3: US INTERNATIONAL WIRE */}
          {activeTab === "us-intl" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
                <h4 className="font-montserrat font-extrabold text-sm text-gisc-green pb-2.5 mb-2 border-b border-gisc-green/12">
                  3. US International Wire — Intermediary Bank
                </h4>
                <CopyRow
                  id="usi-int-bank"
                  label="Intermediary Bank Name"
                  value="CenterState Bank of Florida, N. A."
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-int-swift"
                  label="SWIFT Code"
                  value="CSBKUS33"
                  mono
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-int-addr"
                  label="Intermediary Bank Address"
                  value="400 Interstate North Parkway"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-int-city"
                  label="City / State / Zip"
                  value="Atlanta, GA 30339"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
              </div>

              <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
                <h4 className="font-montserrat font-extrabold text-xs uppercase tracking-[0.16em] text-gisc-gold-muted pb-2.5 mb-2 border-b border-gisc-green/12">
                  Further Credit to Beneficiary Bank
                </h4>
                <CopyRow
                  id="usi-bb-name"
                  label="Bank's Name"
                  value="Southern First Bank"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-bb-addr"
                  label="Bank's Address"
                  value="100 South Elm Street Suite 100"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-bb-city"
                  label="City / State / Zip"
                  value="Greensboro NC 27401"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-bb-aba"
                  label="ABA or Routing Number"
                  value="053208011"
                  mono
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
              </div>

              <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-5">
                <h4 className="font-montserrat font-extrabold text-xs uppercase tracking-[0.16em] text-gisc-gold-muted pb-2.5 mb-2 border-b border-gisc-green/12">
                  Beneficiary
                </h4>
                <CopyRow
                  id="usi-ben-name"
                  label="Account Name"
                  value="Adamu Haruna DBA Scrabble Association of Ghana"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-ben-addr"
                  label="Account Address"
                  value="6409 New Bailey Trl"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-ben-city"
                  label="City / State / Zip"
                  value="Greensboro NC 27455"
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <CopyRow
                  id="usi-ben-num"
                  label="Account Number"
                  value="0001639632"
                  mono
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
              </div>
            </div>
          )}

          {/* TAB 4: ZELLE */}
          {activeTab === "zelle" && (
            <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/35 p-6">
              <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gisc-green/12">
                <FiSend className="w-4 h-4 text-gisc-gold-muted" />
                <h4 className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                  Payment through Zelle
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-gisc-ink/75 mb-4 leading-relaxed">
                Send your <strong>$200 USD</strong> tournament registration fee
                directly via Zelle and include your full name and Pass ID (
                <span className="font-mono font-bold text-gisc-green">
                  {participant.passId}
                </span>
                ) in the memo.
              </p>
              <CopyRow
                id="zelle-email"
                label="Pay To (Zelle Email)"
                value="hadamu1@gmail.com"
                mono
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-gisc-green/15 bg-gisc-cream-card flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-gisc-green/25 hover:border-gisc-green text-gisc-green px-4 py-2 text-xs font-montserrat font-bold"
          >
            Close
          </button>

          <Link
            href="/independence-cup/participants"
            className="inline-flex items-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream px-5 py-2.5 text-xs sm:text-sm font-montserrat font-bold group shadow-md"
          >
            <span>View Participants Roster</span>
            <FiArrowRight className="w-4 h-4 text-gisc-gold-bright transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

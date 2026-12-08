"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Download, ExternalLink, FileText } from "lucide-react";

interface PDFViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title: string;
  downloadFilename?: string;
}

export default function PDFViewerModal({
  isOpen,
  onClose,
  pdfUrl,
  title,
  downloadFilename,
}: PDFViewerModalProps) {
  const [animating, setAnimating] = useState(false);
  const [slideDir, setSlideDir] = useState<"left" | "right">("left");

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleOpen = useCallback(() => {
    setAnimating(true);
    setTimeout(() => setAnimating(false), 400);
  }, []);

  useEffect(() => {
    if (isOpen) handleOpen();
  }, [isOpen, handleOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`PDF Viewer: ${title}`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel — page-flip entrance animation */}
      <div
        className={`
          cinematic-keep-dark relative z-10 w-full max-w-5xl h-[90vh] flex flex-col
          bg-[#080D19] border border-[#273449] rounded-xl shadow-2xl
          transition-all duration-400 ease-out
          ${animating
            ? "opacity-0 scale-95 translate-y-4"
            : "opacity-100 scale-100 translate-y-0"
          }
        `}
        style={{
          transformOrigin: "center top",
        }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#273449] flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded bg-[#E91E79]/15 border border-[#E91E79]/30 flex items-center justify-center flex-shrink-0">
              <FileText className="w-4 h-4 text-[#E91E79]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading font-black text-sm text-white uppercase tracking-wide truncate">
                {title}
              </h2>
              <p className="text-[11px] font-mono text-[#7E8B9F]">
                TEAM 11 CM SHRI — NRL 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Download Button */}
            <a
              href={pdfUrl}
              download={downloadFilename || true}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#168CFF] hover:bg-[#0D7BE6] text-white font-heading font-bold text-xs uppercase tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">Save</span>
            </a>

            {/* Open in new tab */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded text-[#B8C1D1] hover:text-white hover:bg-[#101827] transition-colors focus:outline-none focus:ring-1 focus:ring-[#273449]"
              title="Open in new tab"
              aria-label="Open PDF in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded text-[#B8C1D1] hover:text-white hover:bg-[#E91E79]/15 transition-colors focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
              aria-label="Close PDF viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF iframe — page-flip style container */}
        <div className="flex-1 relative overflow-hidden rounded-b-xl bg-[#0A1020]">
          {/* Animated page-turn shimmer on open */}
          <div
            className={`absolute inset-0 z-10 pointer-events-none
              bg-gradient-to-r from-transparent via-white/5 to-transparent
              transition-transform duration-700
              ${animating ? "-translate-x-full" : "translate-x-[200%]"}
            `}
          />

          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1&view=FitH`}
            className="w-full h-full border-0 rounded-b-xl"
            title={title}
            aria-label={`PDF document: ${title}`}
          />
        </div>

        {/* Footer hint */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#080D19]/90 border border-[#273449] text-[10px] font-mono text-[#7E8B9F] pointer-events-none">
          Use browser controls to navigate pages · Press Esc to close
        </div>
      </div>
    </div>
  );
}

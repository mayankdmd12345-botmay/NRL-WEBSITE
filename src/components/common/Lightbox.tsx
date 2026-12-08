"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  images: {
    url: string;
    caption?: string;
    title?: string;
    isVideo?: boolean;
    videoUrl?: string;
  }[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [isOpen, onClose, onPrev, onNext]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [handleKeyDown, isOpen]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div
      className="cinematic-keep-dark fixed inset-0 z-[250] bg-[#080D19]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between z-10 w-full max-w-6xl mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs text-[#B8C1D1] font-tech font-semibold">
          {currentIndex + 1} / {images.length}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-[#101827] border border-[#273449] text-white hover:text-[#E91E79] hover:border-[#E91E79] transition-colors focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Container */}
      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prev Button */}
        {images.length > 1 && (
          <button
            onClick={onPrev}
            className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-[#101827]/80 hover:bg-[#101827] border border-[#273449] text-white hover:text-[#168CFF] hover:border-[#168CFF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="relative w-full h-[65vh] max-h-[720px] rounded-lg overflow-hidden border border-[#273449] bg-black/80 flex items-center justify-center">
          {currentImage.isVideo || currentImage.videoUrl || /\.(mp4|webm|mov)$/i.test(currentImage.url) ? (
            <video
              key={currentImage.videoUrl || currentImage.url}
              src={currentImage.videoUrl || currentImage.url}
              controls
              autoPlay
              playsInline
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <Image
              src={currentImage.url}
              alt={currentImage.caption || currentImage.title || "Image"}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-contain"
              priority
            />
          )}
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={onNext}
            className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-[#101827]/80 hover:bg-[#101827] border border-[#273449] text-white hover:text-[#168CFF] hover:border-[#168CFF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Caption */}
      <div
        className="z-10 w-full max-w-4xl mx-auto text-center bg-[#101827]/90 border border-[#273449] p-3 rounded-md"
        onClick={(e) => e.stopPropagation()}
      >
        {currentImage.title && (
          <h4 className="text-sm font-heading font-bold text-white mb-0.5">
            {currentImage.title}
          </h4>
        )}
        {currentImage.caption && (
          <p className="text-xs text-[#B8C1D1]">{currentImage.caption}</p>
        )}
      </div>
    </div>
  );
}

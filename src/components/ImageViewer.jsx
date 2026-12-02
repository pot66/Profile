import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useModalEffects } from '../hooks/useModalEffects';

export default function ImageViewer({ images = [], initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, images]);

  const total = images.length;

  const showPrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const showNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleNavigationKey = useCallback(
    (event) => {
      if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    },
    [showPrev, showNext]
  );

  useModalEffects(total > 0, onClose, handleNavigationKey);

  if (total === 0) return null;

  const current = images[currentIndex] || images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-between bg-[#0B1020]/95 p-4 text-white backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-5xl items-center justify-between gap-4"
      >
        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-slate-200">
          {currentIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-1 items-center justify-center py-4"
      >
        {total > 1 && (
          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous image"
            className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#151C2F]/85 text-white shadow-lg transition-colors hover:bg-[#7657E8] sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.caption || `Image ${currentIndex + 1}`}
          className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#151C2F]/85 text-white shadow-lg transition-colors hover:bg-[#7657E8] sm:right-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl text-center"
      >
        {current.caption && (
          <p className="text-sm font-medium text-slate-200">{current.caption}</p>
        )}
      </div>
    </div>
  );
}

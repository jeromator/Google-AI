import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/collegeData';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightboxModal({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxModalProps) {
  const activePhoto =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length, onClose, onSelectIndex]);

  if (activeIndex === null || !activePhoto) return null;

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 backdrop-blur-[3px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF8F4] border border-[#E5E0D8] rounded-md shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E0D8] bg-[#F2EFE9]/70">
          <div className="text-xs tracking-widest uppercase text-[#57534E]">
            {activePhoto.plateNumber} · {activePhoto.category}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#57534E] tabular-nums mr-2">
              {activeIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="inline-flex items-center justify-center w-9 h-9 text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F2EFE9] rounded-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="inline-flex items-center justify-center w-9 h-9 text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F2EFE9] rounded-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex items-center justify-center w-9 h-9 text-[#57534E] hover:text-[#1C1917] hover:bg-[#E5E0D8]/60 rounded-md transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div
            className={`w-full overflow-hidden rounded-sm border border-[#E5E0D8] bg-[#F2EFE9] ${
              activePhoto.aspectRatio === '16:9' ? 'aspect-[16/9]' : 'aspect-[4/3] max-h-[62vh] mx-auto'
            }`}
          >
            <ResilientImage
              src={activePhoto.image}
              alt={activePhoto.caption}
              fallbackTitle={activePhoto.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="max-w-2xl">
              <h2
                id="lightbox-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]"
              >
                {activePhoto.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                {activePhoto.caption}
              </p>
            </div>
            <dl className="sm:text-right text-xs text-[#57534E] space-y-1 shrink-0">
              <div>
                <dt className="sr-only">Date</dt>
                <dd className="font-medium text-[#1C1917] tabular-nums">
                  {activePhoto.eventDate}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd>{activePhoto.location}</dd>
              </div>
              <div>
                <dt className="sr-only">Credit</dt>
                <dd className="italic font-serif">{activePhoto.credit}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

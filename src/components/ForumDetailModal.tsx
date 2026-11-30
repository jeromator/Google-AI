import { useEffect } from 'react';
import { Lock, X } from 'lucide-react';
import type { StudentForum } from '../data/collegeData';
import { ResilientImage } from './ResilientImage';

interface ForumDetailModalProps {
  forum: StudentForum | null;
  onClose: () => void;
}

export function ForumDetailModal({ forum, onClose }: ForumDetailModalProps) {
  useEffect(() => {
    if (!forum) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [forum, onClose]);

  if (!forum) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="forum-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF8F4] border border-[#E5E0D8] rounded-md shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#E5E0D8]">
          <div>
            <p className="text-xs tracking-wider uppercase text-[#855828] font-medium">
              {forum.category} · {forum.meetingTime} · Students Only
            </p>
            <h2
              id="forum-modal-title"
              className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] text-balance"
            >
              {forum.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close forum details"
            className="inline-flex items-center justify-center w-10 h-10 text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EFE9] rounded-md transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6">
          {forum.image && (
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E5E0D8] bg-[#F2EFE9]">
                <ResilientImage
                  src={forum.image}
                  alt={forum.imageCaption || forum.title}
                  fallbackTitle={forum.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {forum.imageCaption && (
                <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
                  {forum.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#57534E] font-semibold mb-2">
              Forum Charter
            </h3>
            <p className="text-[15px] leading-relaxed text-[#292524]">{forum.charter}</p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E5E0D8] text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Student Convener</dt>
              <dd className="mt-0.5 font-medium text-[#1C1917]">{forum.convener}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Faculty Advisor</dt>
              <dd className="mt-0.5 font-medium text-[#1C1917]">{forum.facultyAdvisor}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Assembly Venue</dt>
              <dd className="mt-0.5 font-medium text-[#1C1917]">{forum.hall}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Active Members</dt>
              <dd className="mt-0.5 font-medium text-[#1C1917] tabular-nums">
                {forum.memberCount} Resident Students
              </dd>
            </div>
          </dl>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#57534E] font-semibold mb-2.5">
                Current Focus &amp; Activities
              </h3>
              <ul className="space-y-2 text-sm text-[#292524]">
                {forum.recentTopics.map((topic, index) => (
                  <li key={topic} className="leading-snug">
                    <span className="font-serif italic text-[#855828] mr-1.5 tabular-nums">
                      0{index + 1}.
                    </span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#57534E] font-semibold mb-2.5">
                Core References
              </h3>
              <ul className="space-y-2 text-sm text-[#292524]">
                {forum.readingList.map((book) => (
                  <li key={book} className="leading-snug">
                    {book}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-4 bg-[#F2EFE9] border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs text-[#57534E]">
            <Lock className="w-3.5 h-3.5 text-[#855828] shrink-0" />
            <span>Private internal forum — open exclusively to DNC Jesuits students.</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#162C47] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

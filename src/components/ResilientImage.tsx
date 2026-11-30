import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'DNC Jesuits Archive',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EFE9] via-[#E8E2D8] to-[#DFD8CC] text-[#57534E] p-6 text-center ${className}`}
      >
        <BookOpen className="w-7 h-7 text-[#1E3A5F]/60 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg font-medium text-[#1C1917] max-w-xs text-balance">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { Palette } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Visual preview',
  fallbackSubtitle = 'Creative composition',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-raised ${className}`}
      >
        <Palette size={28} strokeWidth={1.5} className="text-ink-3 mb-2" aria-hidden="true" />
        <span className="font-display font-medium text-xl text-ink">{fallbackTitle}</span>
        <span className="text-sm text-ink-3 mt-1">{fallbackSubtitle}</span>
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

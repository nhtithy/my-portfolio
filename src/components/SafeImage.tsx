import { useState } from 'react';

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
  fallbackTitle = 'Visual Preview',
  fallbackSubtitle = 'Creative Composition',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-primary-soft via-surface-muted to-background border border-outline ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-accent-ink mb-2" aria-hidden="true">
          palette
        </span>
        <span className="font-headline text-headline-sm text-on-surface">{fallbackTitle}</span>
        <span className="font-label text-label-sm text-on-surface-muted mt-1">{fallbackSubtitle}</span>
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

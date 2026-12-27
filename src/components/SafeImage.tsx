import { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  darkFallback?: boolean;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  darkFallback = false,
  loading,
  decoding = 'async',
  fetchPriority,
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Imagem do portfólio'}
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${
          darkFallback
            ? 'bg-light-primary text-light-on-primary'
            : 'bg-light-surface-container text-light-primary'
        } ${className}`}
      >
        <span className="font-headline text-title-lg uppercase tracking-tight">
          {fallbackTitle || 'Leandro Real'}
        </span>
        {fallbackSubtitle && (
          <span
            className={`mt-1 font-body text-label-sm ${
              darkFallback ? 'text-light-secondary-container' : 'text-light-on-surface-variant'
            }`}
          >
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1b1b1c] text-[#FFFFFF] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-[#173FF5]/20 text-[#FFE15A] flex items-center justify-center mb-3">
          <Layers className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-display font-semibold text-sm tracking-tight text-[#FFFFFF]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

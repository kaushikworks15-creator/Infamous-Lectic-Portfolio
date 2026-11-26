import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#E7E3D8] ${aspectClass}`}
      >
        {hasError ? (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full flex-col items-center justify-center gap-3 border border-[#D6D2C7] bg-[#EAE6DC] p-6 text-center text-[#57544E]"
          >
            <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
            <span className="max-w-xs text-xs tracking-wide">{alt}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[#57544E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

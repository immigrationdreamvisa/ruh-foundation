import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}

/**
 * Resilient editorial image frame with zero-broken-image architectural fallback
 * and optional museum-grade figure caption.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  figureNumber,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div className={`relative overflow-hidden bg-[#171717]/10 ${aspectClass}`}>
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-6 bg-[#171717] text-[#F1EFE8]">
            <div className="flex items-center justify-between text-xs font-heading tracking-widest uppercase text-[#B9B8B3]">
              <span>RUH Foundation Archive</span>
              {figureNumber && <span>{figureNumber}</span>}
            </div>
            <div className="w-12 h-px bg-[#D5F36A]" />
            <p className="font-editorial italic text-xl text-[#F1EFE8]/90 max-w-xs">
              {alt}
            </p>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-xs text-[#171717]/65 font-sans">
          <span className="font-editorial italic text-[13px] tracking-normal">
            {figureNumber ? `${figureNumber} — ` : ''}
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
};

import { useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { ASSET_DIMENSIONS } from '../data/content';

interface ImageLightboxProps {
  image: { src: string; alt: string; caption?: string } | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="lightbox-animate relative flex max-h-[92vh] max-w-4xl flex-col items-center overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A] p-3 shadow-2xl sm:p-4"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-all duration-150 hover:scale-105 hover:bg-[#FF7A00]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="max-h-[78vh] overflow-auto rounded-xl">
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[76vh] w-auto rounded-lg object-contain"
          />
        </div>

        {image.caption && (
          <p className="mt-3 px-2 text-center text-sm font-medium text-gray-200">{image.caption}</p>
        )}
      </div>
    </div>
  );
}

interface ScreenshotCardProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  objectFit?: 'contain' | 'cover';
  maxWidthClass?: string;
  onZoom?: (image: { src: string; alt: string; caption?: string }) => void;
}

export function ScreenshotCard({
  src,
  alt,
  caption,
  aspectClass,
  objectFit = 'cover',
  maxWidthClass = 'w-full',
  onZoom,
}: ScreenshotCardProps) {
  const dims = ASSET_DIMENSIONS[src];
  return (
    <figure className={`img-animate-in mx-auto ${maxWidthClass}`}>
      <button
        type="button"
        onClick={() => onZoom?.({ src, alt, caption })}
        className="group relative block w-full overflow-hidden rounded-xl border-2 border-[#FF7A00]/80 bg-[#0B1220] text-left shadow-[0_12px_28px_rgba(15,23,42,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF7A00] hover:shadow-[0_20px_42px_rgba(255,122,0,0.28)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#FF7A00]"
        aria-label={`View larger image: ${caption || alt}`}
      >
        <div className={`img-shine-overlay w-full overflow-hidden bg-[#0B1220] ${aspectClass ?? ''}`}>
          <img
            src={src}
            alt={alt}
            width={dims?.width}
            height={dims?.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`w-full ${aspectClass ? 'h-full' : 'h-auto'} transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              objectFit === 'contain' ? 'object-contain' : 'object-cover object-top'
            }`}
          />
        </div>
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:bg-[#FF7A00] group-hover:opacity-100">
          <ZoomIn className="h-3.5 w-3.5 text-[#FF9F1C] transition-colors group-hover:text-white" aria-hidden="true" />
          <span>Zoom</span>
        </span>
      </button>
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs font-semibold text-gray-700 sm:text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

import { getImageProps } from "next/image";

type VistaProps = {
  src: string;
  alt: string;
  /** Width the picture is drawn at, when it covers a whole screen. */
  sizes: string;
  /** `object-position`, when the middle of the picture is not what matters. */
  position?: string;
  /** A second crop for landscape screens; `src` then serves phones and upright tablets. */
  wide?: { src: string; sizes: string };
  className?: string;
  /** Serve the file exactly as it is, with no resizing or re-encoding. */
  original?: boolean;
};

/** One picture, edge to edge, that holds still while the page scrolls past it. No words. */
export function Vista({ src, alt, sizes, position, wide, className, original }: VistaProps) {
  const shared = { alt, fill: true, quality: 92, unoptimized: original } as const;
  const still = getImageProps({ ...shared, src, sizes }).props;
  const landscape = wide && getImageProps({ ...shared, ...wide }).props;

  return (
    <div className={className ? `vista ${className}` : "vista"} data-chapter data-tone="dark">
      <div className="vista-still">
        <picture>
          {landscape ? (
            <source
              media="(min-width: 40.01rem) and (min-aspect-ratio: 1/1)"
              srcSet={landscape.srcSet}
              sizes={landscape.sizes}
            />
          ) : null}
          <img {...still} alt={alt} style={{ ...still.style, objectPosition: position }} />
        </picture>
      </div>
    </div>
  );
}

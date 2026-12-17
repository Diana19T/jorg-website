import type { ImgHTMLAttributes } from "react";

export const MOBILE_MEDIA = "(max-width: 1023px)";

type ResponsiveImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  /** Crop used on phones (from the *_mobile design exports). */
  mobileSrc?: string;
};

/** <img> that swaps to a phone-specific crop below 768px. */
export function ResponsiveImage({ mobileSrc, alt = "", ...props }: ResponsiveImageProps) {
  if (!mobileSrc) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img alt={alt} {...props} />;
  }
  return (
    <picture style={{ display: "contents" }}>
      <source media={MOBILE_MEDIA} srcSet={mobileSrc} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img alt={alt} {...props} />
    </picture>
  );
}

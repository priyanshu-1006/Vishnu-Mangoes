import type { Photo } from "@/lib/catalog";

export interface PictureProps {
  photo: Photo;
  width?: number;
  height?: number;
  sizes: string;
  className?: string;
  eager?: boolean;
  priority?: boolean;
  onSettled?: () => void;
}

export function Picture({ photo, width = photo.width ?? 1200, height = photo.height ?? 900, sizes, className, eager, priority, onSettled }: PictureProps) {
  const candidates = photo.small ? [
    `${photo.small} 640w`,
    ...(photo.medium ? [`${photo.medium.src} ${photo.medium.width}w`] : []),
    `${photo.src} ${width}w`,
  ].join(", ") : undefined;
  const mobile = photo.mobile;
  const compact = mobile?.compact;
  const mobileMedia = compact ? "(430px <= width < 768px)" : "(width < 768px)";

  return (
    <picture className={className}>
      {priority && mobile && (
        <>
          {compact && <link rel="preload" as="image" href={compact.src} media="(width < 430px)" fetchPriority="high" />}
          <link rel="preload" as="image" href={mobile.src} media={mobileMedia} fetchPriority="high" />
          <link rel="preload" as="image" imageSrcSet={candidates} imageSizes={sizes} media="(width >= 768px)" fetchPriority="high" />
        </>
      )}
      {compact && <source media="(width < 430px)" srcSet={`${compact.src} ${compact.width}w`} sizes={sizes} />}
      {mobile && <source media={mobileMedia} srcSet={`${mobile.src} ${mobile.width}w`} sizes={sizes} />}
      {candidates && <source srcSet={candidates} sizes={sizes} />}
      <img
        src={photo.src}
        alt={photo.alt}
        width={width}
        height={height}
        decoding="async"
        loading={eager || priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : eager ? undefined : "low"}
        onLoad={onSettled}
        onError={onSettled}
      />
    </picture>
  );
}

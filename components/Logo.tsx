import manifest from "@/content/image-manifest.json";
import { asset } from "@/content/asset";

const logo = (manifest as Record<string, { width: number; height: number }>)[
  "logo-white"
];

/**
 * The Dubai Rapid Properties lockup — white artwork with the accent star, so
 * it must always sit on a dark background: the header keeps a scrim over the
 * hero and turns solid #2e2e2e on scroll, and the footer is #2e2e2e.
 *
 * The mark is close to 2:1, far squarer than a plain wordmark, so the heights
 * set by callers are larger than a wordmark would need for the same presence.
 */
export default function Logo({
  className = "",
  priority = false,
}: {
  /** Set the height here; width follows from the intrinsic ratio. */
  className?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={asset("/images/logo-white.webp")} />
      <img
        src={asset("/images/logo-white.png")}
        alt="Dubai Rapid Properties"
        width={logo.width}
        height={logo.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={`w-auto ${className}`}
      />
    </picture>
  );
}

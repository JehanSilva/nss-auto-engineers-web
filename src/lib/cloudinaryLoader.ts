import type { ImageLoaderProps } from "next/image";

// Resize/optimize images on Cloudinary instead of Vercel's image optimizer,
// which has a monthly quota (402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED once exceeded).
const UPLOAD = "/image/upload/";

export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.includes("res.cloudinary.com") && src.includes(UPLOAD)) {
    const transform = `f_auto,q_${quality ?? "auto"},w_${width},c_limit`;
    return src.replace(UPLOAD, `${UPLOAD}${transform}/`);
  }

  // Local files (/assets/...) are served as-is; the query param just satisfies next/image's width check.
  if (src.startsWith("/")) return `${src}?w=${width}`;

  // Other remote images (SVG icons, brand logos) are small and served directly.
  return src;
}

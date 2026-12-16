/** Free-plan catalog images: hard cap 50 KB after compress. */
export const MAX_IMAGE_BYTES = 50 * 1024;

const ACCEPT = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function isAllowedImageType(type: string) {
  return ACCEPT.includes(type);
}

function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image."));
    };
    image.src = url;
  });
}

async function canvasToJpegBlob(
  image: HTMLImageElement,
  maxEdge: number,
  quality: number,
): Promise<Blob> {
  const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not process the image.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((value) => resolve(value), "image/jpeg", quality),
  );
  if (!blob) throw new Error("Could not compress the image.");
  return blob;
}

/**
 * Compress an image to JPEG under MAX_IMAGE_BYTES.
 * Returns a File ready for upload, or throws a clear error.
 */
export async function compressImageToLimit(file: File): Promise<File> {
  if (!isAllowedImageType(file.type) && !file.type.startsWith("image/")) {
    throw new Error("Use a JPG, PNG, WebP, or GIF image.");
  }

  if (file.size <= MAX_IMAGE_BYTES && (file.type === "image/jpeg" || file.type === "image/webp")) {
    return file;
  }

  const image = await loadImage(file);
  const edges = [1280, 960, 720, 560, 420, 320, 240];
  const qualities = [0.82, 0.7, 0.58, 0.48, 0.38, 0.28, 0.2];

  let best: Blob | null = null;
  for (const edge of edges) {
    for (const quality of qualities) {
      const blob = await canvasToJpegBlob(image, edge, quality);
      if (!best || blob.size < best.size) best = blob;
      if (blob.size <= MAX_IMAGE_BYTES) {
        const name = file.name.replace(/\.\w+$/, "") || "image";
        return new File([blob], `${name}.jpg`, { type: "image/jpeg" });
      }
    }
  }

  const kb = Math.ceil((best?.size ?? file.size) / 1024);
  throw new Error(
    `Image is still about ${kb} KB after compress. Free plan limit is 50 KB — use a smaller photo.`,
  );
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

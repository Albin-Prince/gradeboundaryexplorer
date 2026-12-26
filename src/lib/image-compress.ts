export type CompressImageOptions = {
  /** Longest side in pixels after resizing. */
  maxDimension?: number;
  /** Encoder quality between 0 and 1. */
  quality?: number;
  /** Small images below this size and dimension are left untouched. */
  maxBytes?: number;
};

const SKIP_TYPES = new Set(["image/svg+xml", "image/gif"]);

/**
 * Resize and re-encode a large raster image before it is uploaded to Supabase
 * Storage. SVG and GIF keep their original bytes, and any failure returns the
 * original file so an upload is never blocked by compression.
 */
export async function compressImageFile(
  file: File,
  options: CompressImageOptions = {},
): Promise<File> {
  if (!file.type.startsWith("image/") || SKIP_TYPES.has(file.type)) return file;
  if (typeof document === "undefined" || typeof createImageBitmap !== "function") return file;

  const maxDimension = options.maxDimension ?? 1600;
  const quality = options.quality ?? 0.82;
  const maxBytes = options.maxBytes ?? 250 * 1024;
  let bitmap: ImageBitmap | null = null;

  try {
    bitmap = await createImageBitmap(file);
    const longest = Math.max(bitmap.width, bitmap.height);
    const scale = longest > maxDimension ? maxDimension / longest : 1;
    const needsReencode = file.type !== "image/jpeg" && file.type !== "image/webp";
    if (scale === 1 && file.size <= maxBytes && !needsReencode) return file;

    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, width, height);

    const requestedType =
      file.type === "image/png" || file.type === "image/webp" ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, requestedType, quality);
    });
    if (!blob || blob.size >= file.size) return file;

    // Some browsers ignore an unsupported encoder type and return PNG instead.
    const actualType = blob.type || requestedType;
    if (actualType !== "image/webp" && actualType !== "image/jpeg" && actualType !== "image/png") {
      return file;
    }
    const extension =
      actualType === "image/webp" ? "webp" : actualType === "image/png" ? "png" : "jpg";
    const name = file.name.replace(/\.[^.]+$/, "") || "image";
    return new File([blob], `${name}.${extension}`, {
      type: actualType,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}

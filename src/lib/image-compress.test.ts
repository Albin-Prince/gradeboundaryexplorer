import { afterEach, describe, expect, it, vi } from "vitest";

import { compressImageFile } from "./image-compress";

type FakeCanvas = {
  width: number;
  height: number;
  getContext: () => { drawImage: ReturnType<typeof vi.fn> };
  toBlob: (callback: BlobCallback, type?: string, quality?: number) => void;
};

function stubBrowser(options: {
  width?: number;
  height?: number;
  originalBytes?: number;
  outputBytes?: number;
  outputType?: string;
}) {
  const width = options.width ?? 3000;
  const height = options.height ?? 2000;
  const outputBytes = options.outputBytes ?? 1000;
  const close = vi.fn();
  const drawImage = vi.fn();
  const toBlob = vi.fn((callback: BlobCallback, type?: string) => {
    callback(new Blob([new Uint8Array(outputBytes)], { type: options.outputType ?? type }));
  });
  const canvas: FakeCanvas = {
    width: 0,
    height: 0,
    getContext: () => ({ drawImage }),
    toBlob,
  };
  const createElement = vi.fn(() => canvas);
  const createImageBitmap = vi.fn(async () => ({ width, height, close }));
  vi.stubGlobal("document", { createElement });
  vi.stubGlobal("createImageBitmap", createImageBitmap);
  return { canvas, close, drawImage, toBlob, createElement, createImageBitmap };
}

function fileOf(bytes: number, name: string, type: string) {
  return new File([new Uint8Array(bytes)], name, { type });
}

describe("compressImageFile", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("leaves non-image, SVG and GIF files untouched", async () => {
    const { createImageBitmap } = stubBrowser({});
    const pdf = fileOf(5000, "paper.pdf", "application/pdf");
    const svg = fileOf(5000, "logo.svg", "image/svg+xml");
    const gif = fileOf(5000, "anim.gif", "image/gif");

    await expect(compressImageFile(pdf)).resolves.toBe(pdf);
    await expect(compressImageFile(svg)).resolves.toBe(svg);
    await expect(compressImageFile(gif)).resolves.toBe(gif);
    expect(createImageBitmap).not.toHaveBeenCalled();
  });

  it("resizes a large PNG, re-encodes it as WebP and closes the bitmap", async () => {
    const { canvas, close, drawImage } = stubBrowser({ width: 3000, height: 2000 });
    const original = fileOf(5000, "Diagram Large.PNG", "image/png");

    const result = await compressImageFile(original, { maxDimension: 1600 });

    expect(result.name).toBe("Diagram Large.webp");
    expect(result.type).toBe("image/webp");
    expect(result.size).toBe(1000);
    expect(canvas.width).toBe(1600);
    expect(canvas.height).toBe(1067);
    expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 1600, 1067);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("uses the actual encoded type when a browser falls back to PNG", async () => {
    stubBrowser({ width: 3000, height: 2000, outputType: "image/png" });
    const original = fileOf(5000, "diagram.png", "image/png");

    const result = await compressImageFile(original);

    expect(result.name).toBe("diagram.png");
    expect(result.type).toBe("image/png");
  });

  it("keeps the original when compression does not make the file smaller", async () => {
    const { close } = stubBrowser({ width: 3000, height: 2000, outputBytes: 6000 });
    const original = fileOf(5000, "large.jpg", "image/jpeg");

    const result = await compressImageFile(original);

    expect(result).toBe(original);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("skips small JPEG and WebP images that are already within the limits", async () => {
    const { canvas, close } = stubBrowser({ width: 800, height: 600 });
    const jpeg = fileOf(1000, "small.jpg", "image/jpeg");
    const webp = fileOf(1000, "small.webp", "image/webp");

    await expect(compressImageFile(jpeg)).resolves.toBe(jpeg);
    await expect(compressImageFile(webp)).resolves.toBe(webp);
    expect(canvas.width).toBe(0);
    expect(close).toHaveBeenCalledTimes(2);
  });

  it("returns the original file if image decoding fails", async () => {
    vi.stubGlobal("document", { createElement: vi.fn() });
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => {
        throw new Error("unsupported image");
      }),
    );
    const original = fileOf(5000, "broken.png", "image/png");

    await expect(compressImageFile(original)).resolves.toBe(original);
  });
});

import config from "@/data/configuration.json";

type Result = { ok: true; blob: Blob; width: number; height: number } | { ok: false; error: string };

async function sniffType(file: File): Promise<string | null> {
    const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const ascii = (s: number, e: number) => String.fromCharCode(...Array.from(b.slice(s, e)));
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
    if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "image/png";
    if (ascii(0, 4) === "GIF8") return "image/gif";
    if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
    return null;
}

export async function validateImage(file: File): Promise<Result> {
    const maxBytes = config.limits.maxImageMB * 1024 * 1024;
    if (file.size > maxBytes) return { ok: false, error: `Image trop lourde (maximum ${config.limits.maxImageMB} Mo).` };
    const type = await sniffType(file);
    if (!type) return { ok: false, error: "Format non accepté. Utilise JPEG, PNG, WebP ou GIF." };
    try {
        const bmp = await createImageBitmap(file);
        const { width, height } = bmp;
        bmp.close();
        const max = config.limits.maxImageDimension;
        if (width > max || height > max) return { ok: false, error: `Image trop grande (maximum ${max} px de côté).` };
        return { ok: true, blob: new Blob([file], { type }), width, height };
    } catch {
        return { ok: false, error: "Impossible de lire cette image (fichier corrompu ?)." };
    }
}
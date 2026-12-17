export async function cardToBlob(node: HTMLElement): Promise<Blob> {
    const { toBlob } = await import("html-to-image"); // chargé seulement à l'usage
    const opts = { pixelRatio: 2, backgroundColor: "#0a1230" };
    // Safari rend parfois les images vides au premier appel : on "chauffe" le rendu
    if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) await toBlob(node, opts);
    const blob = await toBlob(node, opts);
    if (!blob) throw new Error("Export impossible");
    return blob;
}

export function saveBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
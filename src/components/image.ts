/** Checks an uploaded cover and shrinks it, so a few pictures do not fill the browser's storage. */
export async function readCover(f: File): Promise<{ url: string } | { error: string }> {
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return { error: 'That file is not a JPG, PNG or WebP image.' };
  if (f.size > 5_000_000) return { error: 'That image is over 5 MB. Try a smaller one.' };
  try {
    const b = await createImageBitmap(f), scale = Math.min(1, 900 / Math.max(b.width, b.height)), c = document.createElement('canvas');
    c.width = Math.round(b.width * scale); c.height = Math.round(b.height * scale); c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/webp', 0.82) };
  } catch { return { error: 'That image could not be opened. Try another one.' }; }
}

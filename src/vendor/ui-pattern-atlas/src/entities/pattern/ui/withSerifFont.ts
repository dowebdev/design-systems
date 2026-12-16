/**
 * Wraps a pattern's lazy loader so Noto Serif KR's CSS loads with it. Use it for every
 * `loadPreview` or `loadThumbnail` whose component uses `font-serif`; a test enforces this.
 * The font module is imported dynamically, so it never joins the first CSS bundle. If only the
 * font fails to load, the sample still renders in the fallback serif; a failing sample still
 * rejects.
 */
export function withSerifFont<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    Promise.all([import("@/entities/pattern/ui/serifFont").catch(() => undefined), load()]).then(
      ([, loaded]) => loaded,
    );
}

import { readdir } from "node:fs/promises";
import path from "node:path";

export type Bloc = {
  src: string;
  /** Readable name taken from the file name, e.g. "camion parisien" */
  caption: string;
};

/** Public folder whose photos appear in the page margins on hover. */
const FOLDER = "images/blocs";

/** Formats every browser can show, best first: WebP wins when a photo exists twice. */
const FORMATS = [".webp", ".avif", ".jpg", ".jpeg", ".png", ".gif"];

/**
 * Lists the margin photos. Any image dropped into public/images/blocs shows up
 * on the next build, with no code change. Formats browsers can't display
 * (HEIC, for instance) are skipped.
 */
export async function getBlocs(): Promise<Bloc[]> {
  let files: string[];
  try {
    files = await readdir(path.join(process.cwd(), "public", FOLDER));
  } catch {
    // No folder: the margins simply stay empty.
    return [];
  }

  const byName = new Map<string, string>();
  for (const file of files) {
    const extension = path.extname(file).toLowerCase();
    if (!FORMATS.includes(extension)) continue;
    const name = path.basename(file, path.extname(file));
    const current = byName.get(name);
    if (
      !current ||
      FORMATS.indexOf(extension) <
        FORMATS.indexOf(path.extname(current).toLowerCase())
    ) {
      byName.set(name, file);
    }
  }

  return [...byName.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, file]) => ({
      src: `/${FOLDER}/${encodeURIComponent(file)}`,
      caption: name.replace(/[-_]+/g, " "),
    }));
}

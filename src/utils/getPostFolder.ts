import type { CollectionEntry } from "astro:content";
import { BLOG_PATH } from "@/content.config";

/** Key for posts placed directly in `src/content/posts/`. */
export const ROOT_FOLDER = "";

/**
 * Folders under `src/content/posts/`, in the order the posts page shows them,
 * with their display names. The handwriting skill files posts by these too.
 */
const FOLDERS: [folder: string, label: string][] = [
  ["projects", "프로젝트"],
  ["troubleshooting", "트러블슈팅"],
  ["design", "설계"],
  ["concepts", "개념 정리"],
];

const FOLDER_LABELS = new Map([...FOLDERS, [ROOT_FOLDER, "일반"]]);

/** Listed folders first, then unlisted ones by name, then root posts. */
function folderRank(folder: string): number {
  if (folder === ROOT_FOLDER) return Infinity;
  const index = FOLDERS.findIndex(([name]) => name === folder);
  return index === -1 ? FOLDERS.length : index;
}

/** Folder of a post relative to the posts root, e.g. `troubleshooting`. */
export function getPostFolder({ filePath }: CollectionEntry<"posts">): string {
  return (
    filePath
      ?.replace(BLOG_PATH, "")
      .split("/")
      .filter(Boolean)
      .slice(0, -1)
      .join("/") ?? ROOT_FOLDER
  );
}

export function getFolderLabel(folder: string): string {
  return FOLDER_LABELS.get(folder) ?? folder;
}

/**
 * Groups posts by folder, keeping each group's input order.
 * Listed folders are always included, even with no posts yet.
 */
export function groupPostsByFolder(posts: CollectionEntry<"posts">[]) {
  const groups = new Map<string, CollectionEntry<"posts">[]>(
    FOLDERS.map(([folder]) => [folder, []])
  );
  for (const post of posts) {
    const folder = getPostFolder(post);
    groups.set(folder, [...(groups.get(folder) ?? []), post]);
  }
  return [...groups.entries()].sort(
    ([a], [b]) => folderRank(a) - folderRank(b) || a.localeCompare(b)
  );
}

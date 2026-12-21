/** Storage key for the desktop sidebar's collapsed state. */
export const SIDEBAR_STORAGE_KEY = "plimsoll.sidebar.collapsed";

type StorageLike = Pick<Storage, "getItem" | "setItem"> | null | undefined;

/** Reads the saved collapsed state. Returns null when absent or unreadable. */
export function readSidebarCollapsed(storage: StorageLike): boolean | null {
  if (!storage) return null;
  try {
    const value = storage.getItem(SIDEBAR_STORAGE_KEY);
    if (value === "true") return true;
    if (value === "false") return false;
    return null;
  } catch {
    return null;
  }
}

/** Saves the collapsed state. Never throws when storage is unavailable or full. */
export function writeSidebarCollapsed(storage: StorageLike, collapsed: boolean): void {
  if (!storage) return;
  try {
    storage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? "true" : "false");
  } catch {
    // Storage can be blocked or full; the sidebar still works for this page view.
  }
}

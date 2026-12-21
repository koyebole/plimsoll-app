import { describe, expect, it } from "vitest";
import { SIDEBAR_STORAGE_KEY, readSidebarCollapsed, writeSidebarCollapsed } from "../lib/sidebar";

const memory = (initial: Record<string, string> = {}) => {
  const values = new Map(Object.entries(initial));
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
};

describe("readSidebarCollapsed", () => {
  it("reads the stored boolean", () => {
    expect(readSidebarCollapsed(memory({ [SIDEBAR_STORAGE_KEY]: "true" }))).toBe(true);
    expect(readSidebarCollapsed(memory({ [SIDEBAR_STORAGE_KEY]: "false" }))).toBe(false);
  });

  it("returns null for missing or unexpected values", () => {
    expect(readSidebarCollapsed(memory())).toBeNull();
    expect(readSidebarCollapsed(memory({ [SIDEBAR_STORAGE_KEY]: "1" }))).toBeNull();
    expect(readSidebarCollapsed(null)).toBeNull();
  });

  it("survives storage that throws", () => {
    expect(
      readSidebarCollapsed({
        getItem: () => {
          throw new Error("blocked");
        },
      }),
    ).toBeNull();
  });
});

describe("writeSidebarCollapsed", () => {
  it("stores the collapsed state as a string", () => {
    const store = memory();
    writeSidebarCollapsed(store, true);
    expect(store.values.get(SIDEBAR_STORAGE_KEY)).toBe("true");
    writeSidebarCollapsed(store, false);
    expect(store.values.get(SIDEBAR_STORAGE_KEY)).toBe("false");
  });

  it("does not throw when storage is absent or full", () => {
    expect(() => writeSidebarCollapsed(null, true)).not.toThrow();
    expect(() =>
      writeSidebarCollapsed(
        {
          setItem: () => {
            throw new Error("QuotaExceededError");
          },
        },
        true,
      ),
    ).not.toThrow();
  });
});

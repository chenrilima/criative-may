const prefix = "criative-may:";

export const storageUtils = {
  getJSON<T>(key: string): T | null {
    if (typeof window === "undefined") return null;
    try { const value = window.localStorage.getItem(`${prefix}${key}`); return value ? JSON.parse(value) as T : null; } catch { return null; }
  },
  setJSON(key: string, value: unknown) {
    if (typeof window === "undefined") return;
    try { window.localStorage.setItem(`${prefix}${key}`, JSON.stringify(value)); } catch { /* Storage may be unavailable in private mode. */ }
  },
  removeItem(key: string) {
    if (typeof window === "undefined") return;
    try { window.localStorage.removeItem(`${prefix}${key}`); } catch { /* Safe no-op. */ }
  },
};


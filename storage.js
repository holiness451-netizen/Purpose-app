// Async key-value storage backed by localStorage (works in the Android WebView).
export const store = {
  async get(key) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? null : { key, value };
    } catch (e) {
      return null;
    }
  },
  async set(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return { key, value };
    } catch (e) {
      return null;
    }
  },
  async delete(key) {
    try {
      window.localStorage.removeItem(key);
      return { key, deleted: true };
    } catch (e) {
      return null;
    }
  },
};

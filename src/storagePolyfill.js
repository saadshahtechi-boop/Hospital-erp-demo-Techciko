// The app was originally built to run inside a Claude.ai artifact, which provides
// a real persistent `window.storage` API automatically. That API doesn't exist in a
// normal browser / Vercel deployment, so this file provides a drop-in replacement
// using the browser's built-in localStorage — same method names, same async shape,
// so the rest of the app doesn't need to change at all.
//
// IMPORTANT DIFFERENCE FROM THE ORIGINAL: localStorage is per-browser, per-device.
// It is NOT shared between different computers or different people's browsers the
// way the original Claude artifact storage was. Two receptionists on two different
// computers will each have their own separate copy of the data. For multiple real
// staff members sharing one live dataset, this needs a real backend (see README.md).

if (!window.storage) {
  const keyFor = (key, shared) => (shared ? "shared:" : "personal:") + key;

  window.storage = {
    get: async (key, shared) => {
      const k = keyFor(key, shared);
      const value = window.localStorage.getItem(k);
      if (value === null) {
        throw new Error(`Key "${key}" not found`);
      }
      return { key, value, shared };
    },

    set: async (key, value, shared) => {
      const k = keyFor(key, shared);
      window.localStorage.setItem(k, value);
      return { key, value, shared };
    },

    delete: async (key, shared) => {
      const k = keyFor(key, shared);
      window.localStorage.removeItem(k);
      return { key, deleted: true, shared };
    },

    list: async (prefix = "", shared) => {
      const scope = shared ? "shared:" : "personal:";
      const fullPrefix = scope + prefix;
      const keys = Object.keys(window.localStorage)
        .filter((k) => k.startsWith(fullPrefix))
        .map((k) => k.slice(scope.length));
      return { keys, prefix, shared };
    },
  };
}

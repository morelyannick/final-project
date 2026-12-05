export function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    if (value === null) return fallback;
    return JSON.parse(value);
  } catch (error) {
    console.warn(`Could not read local storage item "${key}".`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save local storage item "${key}".`, error);
    throw new Error("Your browser could not save this change. Check your storage settings and try again.", { cause: error });
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error(`Could not remove local storage item "${key}".`, error);
    throw new Error("Your browser could not update saved settings. Check your storage settings and try again.", { cause: error });
  }
}

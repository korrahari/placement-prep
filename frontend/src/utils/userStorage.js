// Utility to handle user-isolated local storage so each logged-in user only sees their own data

export function getCurrentUser() {
  try {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      return JSON.parse(userStr);
    }
  } catch (e) {
    console.error("Failed to parse user from localStorage:", e);
  }
  return null;
}

export function getUserKey(key) {
  const user = getCurrentUser();
  if (user && user.email) {
    const cleanEmail = user.email.toLowerCase().trim().replace(/[^a-z0-9]/g, "_");
    return `${key}_${cleanEmail}`;
  }
  if (user && user.id) {
    return `${key}_${user.id}`;
  }
  return key;
}

export function getUserItem(key, defaultValue = null) {
  try {
    const fullKey = getUserKey(key);
    const item = localStorage.getItem(fullKey);
    if (item === null) return defaultValue;
    return JSON.parse(item);
  } catch (e) {
    const fullKey = getUserKey(key);
    const item = localStorage.getItem(fullKey);
    return item !== null ? item : defaultValue;
  }
}

export function setUserItem(key, value) {
  try {
    const fullKey = getUserKey(key);
    const stringValue = typeof value === "string" ? value : JSON.stringify(value);
    localStorage.setItem(fullKey, stringValue);
  } catch (e) {
    console.error(`Error setting user item [${key}]:`, e);
  }
}

export function removeUserItem(key) {
  try {
    const fullKey = getUserKey(key);
    localStorage.removeItem(fullKey);
  } catch (e) {
    console.error(`Error removing user item [${key}]:`, e);
  }
}

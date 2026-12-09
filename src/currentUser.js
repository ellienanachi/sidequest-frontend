const STORAGE_KEY = "sidequest-user";

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

// The account saved at login, or null when nobody is logged in.
// Layout sends logged-out visitors back to the landing page.
export function getMe() {
  return readSaved();
}

export const CURRENT_USER_ID = getMe() ? getMe().id : null;
export const ADMIN_ID = 7; // SideQuest Admin

export function logIn(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  window.location.assign(user.role === "ADMIN" ? "/admin/quests" : "/home");
}

export function saveUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function forgetLogin() {
  localStorage.removeItem(STORAGE_KEY);
  window.location.assign("/");
}

export async function logOut() {
  try {
    await fetch((import.meta.env.VITE_API_URL || "/api") + "/accounts/logout", {
      method: "POST",
      credentials: "same-origin",
    });
  } catch {
    // Server down: still log out here.
  }
  forgetLogin();
}

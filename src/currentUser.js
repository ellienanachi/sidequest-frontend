const STORAGE_KEY = "sidequest-user";

const STAND_IN = {
  id: 1,
  email: "juan.delacruz@cit.edu",
  fullName: "Juan Dela Cruz",
  role: "STUDENT",
  status: "ACTIVE",
  tier: "Squire",
  energy: 10,
  preferredLocation: "CCS Building",
};

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function getMe() {
  return readSaved() || STAND_IN;
}

export const CURRENT_USER_ID = getMe().id;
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

import { postJson } from './utils/api.js'

// Who is logged in. After login we keep the account in localStorage,
// so every page knows "who am I?" without asking the backend again.
const STORAGE_KEY = 'sidequest-user'

// The saved account (id, email, fullName, role, status, energy...), or null when nobody is logged in.
export function getMe() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) {
    return null
  }
  return JSON.parse(saved)
}

// The id other endpoints need, e.g. /api/notifications/user/1. null when logged out.
const me = getMe()
export const CURRENT_USER_ID = me === null ? null : me.id

// Save the account and reload, so every page starts again as that person.
export function logIn(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  if (user.role === 'ADMIN') {
    window.location.assign('/admin/quests')
  } else {
    window.location.assign('/home')
  }
}

// Keep the saved account up to date, e.g. the energy left after posting a quest.
export function saveUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export async function logOut() {
  try {
    await postJson('/accounts/logout')
  } catch (err) {
    // The server is down: log out here anyway.
    console.log(err.message)
  }
  localStorage.removeItem(STORAGE_KEY)
  window.location.assign('/')
}
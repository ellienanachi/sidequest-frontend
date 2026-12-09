import { postJson } from './api.js'

// Sends someone a notification, e.g. "₱300 is now held in escrow for you."
export async function tellUser(userId, questId, type, message) {
  try {
    await postJson('/notifications', {
      userId: userId,
      questId: questId,
      type: type,
      message: message,
      read: false,
    })
  } catch (err) {
    // The action itself already worked; a missing alert isn't worth an error on screen.
    console.log(err.message)
  }
}
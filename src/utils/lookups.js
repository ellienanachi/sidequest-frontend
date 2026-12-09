import { getJson } from './api.js'

export const SIZES = [
  { size: 'SMALL', minReward: 30, maxReward: 100, energy: 1 },
  { size: 'MEDIUM', minReward: 101, maxReward: 350, energy: 2 },
  { size: 'LARGE', minReward: 351, maxReward: null, energy: 3 },
]

export function energyForSize(size) {
  const found = SIZES.find((s) => s.size === size)
  return found ? found.energy : 0
}

let categoriesPromise = null
const profilePromises = {}

// GET /api/categories, once per page load.
export function getCategories() {
  if (!categoriesPromise) {
    categoriesPromise = getJson('/categories').catch((err) => {
      categoriesPromise = null
      throw err
    })
  }
  return categoriesPromise
}

// GET /api/profiles/{id}/public, once per person per page load (unless fresh is true).
export function getPublicProfile(userId, fresh = false) {
  if (fresh || !profilePromises[userId]) {
    profilePromises[userId] = getJson('/profiles/' + userId + '/public').catch((err) => {
      delete profilePromises[userId]
      throw err
    })
  }
  return profilePromises[userId]
}

// Adds categoryName and posterName to each quest.
export async function withNames(quests) {
  const categories = await getCategories()
  const posterIds = [...new Set(quests.map((q) => q.posterId))]
  const profiles = await Promise.all(posterIds.map((id) => getPublicProfile(id).catch(() => null)))

  return quests.map((quest) => {
    const poster = profiles[posterIds.indexOf(quest.posterId)]
    const category = categories.find((c) => c.id === quest.categoryId)
    return {
      ...quest,
      categoryName: category ? category.name : '',
      posterName: poster ? poster.fullName : 'Someone',
    }
  })
}
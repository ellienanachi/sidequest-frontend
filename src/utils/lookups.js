// Small helpers about quests that several pages need.
import { getJson } from './api.js'

// The three quest sizes. The backend picks the size from the reward,
// and posting a quest costs its energy.
export const SIZES = [
  { size: 'SMALL', minReward: 30, maxReward: 100, energy: 1 },
  { size: 'MEDIUM', minReward: 101, maxReward: 350, energy: 2 },
  { size: 'LARGE', minReward: 351, maxReward: null, energy: 3 },
]

// 'MEDIUM' -> 2
export function energyForSize(size) {
  const found = SIZES.find((s) => s.size === size)
  if (found) {
    return found.energy
  }
  return 0
}

// Every category: [{ id: 1, name: 'Printing', openQuestCount: 2 }, ...]
export function getCategories() {
  return getJson('/categories')
}

// The quests from the backend only have categoryId and posterId.
// This adds categoryName and posterName to each quest, so the cards can show them.
export async function withNames(quests) {
  const categories = await getCategories()
  const posterNames = {} // posterId -> name, so we ask about each person only once
  const named = []

  for (const quest of quests) {
    if (posterNames[quest.posterId] === undefined) {
      try {
        const poster = await getJson('/profiles/' + quest.posterId + '/public')
        posterNames[quest.posterId] = poster.fullName
      } catch (err) {
        console.log(err.message)
        posterNames[quest.posterId] = 'Someone'
      }
    }

    const category = categories.find((c) => c.id === quest.categoryId)
    let categoryName = ''
    if (category) {
      categoryName = category.name
    }

    named.push({ ...quest, categoryName: categoryName, posterName: posterNames[quest.posterId] })
  }
  return named
}
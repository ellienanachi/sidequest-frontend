// Returns the matching row of SIZES (with its energy cost), or null under ₱30.
import { SIZES } from '../../../utils/lookups.js'

export function sizeFor(reward) {
  for (const s of SIZES) {
    const aboveMin = reward >= s.minReward
    const belowMax = s.maxReward === null || reward <= s.maxReward
    if (aboveMin && belowMax) {
      return s
    }
  }
  return null
}
// Returns the matching row of SIZES (with its energy cost), or null under ₱30.
import { SIZES } from '../../../utils/lookups.js'

export function sizeFor(reward) {
  return SIZES.find((s) => reward >= s.minReward && (s.maxReward === null || reward <= s.maxReward)) || null
}
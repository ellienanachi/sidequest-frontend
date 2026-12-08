export const SIZES = [
  { size: 'SMALL', minReward: 30, maxReward: 100, energy: 1 },
  { size: 'MEDIUM', minReward: 101, maxReward: 350, energy: 2 },
  { size: 'LARGE', minReward: 351, maxReward: null, energy: 3 },
]

export function energyForSize(size) {
  const found = SIZES.find((s) => s.size === size)
  return found ? found.energy : 0
}
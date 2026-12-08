import { SAMPLE_POSTED, SAMPLE_QUESTS } from '../quests.js'

const quest = (id) => [...SAMPLE_POSTED, ...SAMPLE_QUESTS].find((q) => q.id === id)


export const SAMPLE_MY_POSTED = [
  {
    quest: quest(9),
    requests: [],
    picked: { id: 1, questId: 9, adventurerId: 3, status: 'in_progress', adventurer: { userId: 3, fullName: 'Carlo Dizon', averageRating: null } },
    payment: { id: 1, acceptanceId: 1, amount: 180, method: 'gcash', status: 'held' },
    rejectReason: '',
    reviewed: false,
  },
  {
    quest: quest(7),
    requests: [{ id: 7, questId: 7, adventurerId: 4, status: 'requested', adventurer: { userId: 4, fullName: 'Bea Cruz', averageRating: null } }],
    picked: null,
    payment: null,
    rejectReason: '',
    reviewed: false,
  },
  {
    quest: quest(12),
    requests: [],
    picked: { id: 4, questId: 12, adventurerId: 6, status: 'completed', adventurer: { userId: 6, fullName: 'Jamie Lim', averageRating: 5 } },
    payment: { id: 2, acceptanceId: 4, amount: 150, method: 'maya', status: 'released' },
    rejectReason: '',
    reviewed: false,
  },
  { quest: quest(18), requests: [], picked: null, payment: null, rejectReason: '', reviewed: false },
  { quest: quest(19), requests: [], picked: null, payment: null, rejectReason: 'asks someone to do graded work.', reviewed: false },
]

// Quests Juan asked to do: the quest and his acceptance.
export const SAMPLE_MY_ACCEPTED = [
  { quest: quest(2), acceptance: { id: 8, questId: 2, adventurerId: 1, status: 'requested' }, reviewed: false },
  { quest: quest(1), acceptance: { id: 9, questId: 1, adventurerId: 1, status: 'in_progress' }, reviewed: false },
]
// Stand-in notifications
export const SAMPLE_NOTIFICATIONS = [
  { id: 5, userId: 1, questId: 1, type: 'payment_held', message: '₱300 for "Technical personnel needed!" is now held in escrow for you.', read: false, createdAt: '2026-12-08T16:00:00' },
  { id: 2, userId: 1, questId: 9, type: 'quest_in_progress', message: 'Carlo paid into escrow for "Tutor for Data Structures".', read: false, createdAt: '2026-12-08T15:00:00' },
  { id: 3, userId: 1, questId: 16, type: 'quest_cancelled', message: 'Bea cancelled "Borrow a USB-C charger".', read: false, createdAt: '2026-12-08T11:00:00' },
  { id: 4, userId: 1, questId: 10, type: 'payment_released', message: '₱120 for "Print my thesis draft" was released to you.', read: true, createdAt: '2026-12-07T11:00:00' },
  { id: 1, userId: 1, questId: 7, type: 'quest_approved', message: 'Your quest "Moving boxes help" was approved and is on the Quest Board.', read: true, createdAt: '2026-12-06T16:00:00' },
]

//Sample Account
export const SAMPLE_ACCOUNT = { id: 1, userId: 1, fullName: 'Juan Dela Cruz', email: 'juan.delacruz@cit.edu', program: 'BSIT', yearLevel: 3 }
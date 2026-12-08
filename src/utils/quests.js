
export const SAMPLE_CATEGORIES = [
  { id: 1, name: 'Printing' },
  { id: 2, name: 'Tutoring' },
  { id: 3, name: 'Errands' },
  { id: 4, name: 'Equipment' },
  { id: 5, name: 'Tech Help' },
  { id: 6, name: 'Event Help' },
]

export const SAMPLE_QUESTS = [
  { id: 1, posterId: 2, posterName: 'Mary Mendoza', categoryId: 5, categoryName: 'Tech Help', title: 'Technical personnel needed!', description: 'We are looking for technical personnel willing to support us during the opening week, in alliance with the SSG. Setting up laptops, projectors and sound.', size: 'MEDIUM', reward: 300, location: 'CCS Building', status: 'OPEN', deadline: '2026-12-12T17:00:00', createdAt: '2026-12-08T09:00:00' },
  { id: 2, posterId: 3, posterName: 'Carlo Dizon', categoryId: 2, categoryName: 'Tutoring', title: 'Peer tutor needed!', description: 'Looking for a peer tutor for Data Structures: linked lists, stacks and queues before our long quiz.', size: 'MEDIUM', reward: 150, location: 'Library', status: 'OPEN', deadline: '2026-12-11T17:00:00', createdAt: '2026-12-08T08:00:00' },
  { id: 3, posterId: 4, posterName: 'Bea Cruz', categoryId: 1, categoryName: 'Printing', title: 'Printing help needed!', description: 'We need someone to print 3 copies of our 20-page group report and bring them to room 301.', size: 'SMALL', reward: 50, location: 'Library', status: 'OPEN', deadline: '2026-12-09T17:00:00', createdAt: '2026-12-08T07:00:00' },
  { id: 4, posterId: 5, posterName: 'Paolo Reyes', categoryId: 6, categoryName: 'Event Help', title: 'Event helpers needed!', description: 'Help set up chairs, booths and decorations for the CCS week opening program. Half a day.', size: 'LARGE', reward: 400, location: 'Gym', status: 'OPEN', deadline: '2026-12-13T17:00:00', createdAt: '2026-12-08T06:00:00' },
  { id: 5, posterId: 6, posterName: 'Jamie Lim', categoryId: 5, categoryName: 'Tech Help', title: 'Poster designer needed!', description: 'Need a clean poster for ITS week. I will send the text and logo, you send a print-ready file.', size: 'MEDIUM', reward: 200, location: 'Online', status: 'OPEN', deadline: '2026-12-10T17:00:00', createdAt: '2026-12-08T05:00:00' },
  { id: 6, posterId: 4, posterName: 'Bea Cruz', categoryId: 4, categoryName: 'Equipment', title: 'Borrow a scientific calculator', description: "Lending me a scientific calculator for tomorrow's Physics exam. I will return it right after.", size: 'SMALL', reward: 40, location: 'Canteen', status: 'OPEN', deadline: '2026-12-09T17:00:00', createdAt: '2026-12-08T04:00:00' },
]

export const SAMPLE_POSTED = [
  { id: 7, posterId: 1, posterName: 'Juan Dela Cruz', categoryId: 3, categoryName: 'Errands', title: 'Moving boxes help', description: 'Help me carry 6 boxes from the dorm to the CCS org room.', size: 'SMALL', reward: 120, location: 'CCS Building', status: 'OPEN', deadline: '2026-12-10T17:00:00', createdAt: '2026-12-08T03:00:00' },
  { id: 12, posterId: 1, posterName: 'Juan Dela Cruz', categoryId: 5, categoryName: 'Tech Help', title: 'Help me fix my Spring Boot error', description: "My app won't start because of a database error.", size: 'MEDIUM', reward: 150, location: 'Online', status: 'COMPLETED', deadline: '2026-12-05T17:00:00', createdAt: '2026-12-01T10:00:00' },
  { id: 18, posterId: 1, posterName: 'Juan Dela Cruz', categoryId: 3, categoryName: 'Errands', title: 'Org shirt pickup', description: 'Pick up 10 org shirts from the SSG office and bring them to the CCS lobby.', size: 'SMALL', reward: 60, location: 'SSG Office', status: 'PENDING', deadline: '2026-12-12T17:00:00', createdAt: '2026-12-08T12:00:00' },
  { id: 19, posterId: 1, posterName: 'Juan Dela Cruz', categoryId: 2, categoryName: 'Tutoring', title: 'Answer my homework for me', description: 'Answer my Calculus homework and send me the photos.', size: 'SMALL', reward: 80, location: 'Online', status: 'REJECTED', deadline: '2026-12-10T17:00:00', createdAt: '2026-12-07T12:00:00' },
  { id: 9, posterId: 1, posterName: 'Juan Dela Cruz', categoryId: 2, categoryName: 'Tutoring', title: 'Tutor for Data Structures', description: 'One review session on trees and graphs before the finals.', size: 'MEDIUM', reward: 180, location: 'Library', status: 'ACCEPTED', deadline: '2026-12-11T17:00:00', createdAt: '2026-12-08T02:00:00' },
]

export const SAMPLE_RANK = { title: 'Squire', level: 3, maxLevel: 6, points: 95, nextTitle: 'Knight', nextRankPoints: 160, pointsToNext: 65, progressPercent: 18 }

export const SAMPLE_POSTERS = {
  1: { userId: 1, fullName: 'Juan Dela Cruz', averageRating: 4.0, reviews: [{ rating: 5 }, { rating: 4 }, { rating: 3 }] },
  2: { userId: 2, fullName: 'Mary Mendoza', averageRating: 4.0, reviews: [{ rating: 4 }] },
  3: { userId: 3, fullName: 'Carlo Dizon', averageRating: null, reviews: [] },
  4: { userId: 4, fullName: 'Bea Cruz', averageRating: null, reviews: [] },
  5: { userId: 5, fullName: 'Paolo Reyes', averageRating: 4.0, reviews: [{ rating: 4 }] },
  6: { userId: 6, fullName: 'Jamie Lim', averageRating: 5.0, reviews: [{ rating: 5 }] },
}
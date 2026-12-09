//Sample data for now
export const SAMPLE_CATEGORIES = [
    {id: crypto.randomUUID(), name: 'Printing'},
    {id: crypto.randomUUID(), name: 'Tutoring'},
    {id: crypto.randomUUID(), name: 'Errands'},
    {id: crypto.randomUUID(), name: 'Equipment'},
    {id: crypto.randomUUID(), name: 'Tech Help'},
    {id: crypto.randomUUID(), name: 'Event Help'}
]

export const SAMPLE_FORM = {
    title: 'Tutor for Data Structures',
    description: 'One review session on trees and graphs before the finals.',
    categoryId: '2',
    location: 'Library',
    deadline: '2026-12-12T15:00',
    reward: '180',
    photoUrl: '',
}

export const SAMPLE_EDITABLE = [
    { id: 7, posterId: 1, categoryId: 3, title: 'Moving boxes help', description: 'Help me carry 6 boxes from the dorm to the CCS org room.', size: 'SMALL', reward: 120, location: 'CCS Building', status: 'OPEN', deadline: '2026-12-10T17:00:00' },
    { id: 18, posterId: 1, categoryId: 3, title: 'Org shirt pickup', description: 'Pick up 10 org shirts from the SSG office and bring them to the CCS lobby.', size: 'SMALL', reward: 60, location: 'SSG Office', status: 'PENDING', deadline: '2026-12-12T17:00:00' },
]
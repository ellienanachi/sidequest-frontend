export function postedStatus(item) {
  const { quest, picked } = item
  if (quest.status === 'PENDING') return { key: 'pending', label: 'Pending approval' }
  if (quest.status === 'REJECTED') return { key: 'rejected', label: 'Rejected' }
  if (quest.status === 'CANCELLED') return { key: 'cancelled', label: 'Cancelled' }
  if (quest.status === 'EXPIRED') return { key: 'expired', label: 'Expired' }
  if (picked && picked.status === 'completed') return { key: 'completed', label: 'Completed' }
  if (quest.status === 'COMPLETED') return { key: 'completed', label: 'Completed' }
  if (picked && picked.status === 'in_progress') return { key: 'in_progress', label: 'In progress', dark: true }
  if (picked) return { key: 'in_progress', label: 'Waiting for payment', dark: true }
  return { key: 'open', label: 'Open' }
}


export function acceptedStatus(acceptance) {
  switch (acceptance.status) {
    case 'requested':
      return { key: 'requested', label: 'Requested' }
    case 'accepted':
      return { key: 'in_progress', label: 'Accepted', dark: true }
    case 'in_progress':
      return { key: 'in_progress', label: 'In progress', dark: true }
    case 'completed':
      return { key: 'completed', label: 'Completed' }
    case 'rejected':
      return { key: 'closed', label: 'Not picked' }
    default:
      return { key: 'closed', label: 'Cancelled' }
  }
}

export const POSTED_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending approval' },
  { key: 'open', label: 'Open' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'completed', label: 'Completed' },
]

export const ACCEPTED_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'requested', label: 'Requested' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'completed', label: 'Completed' },
]
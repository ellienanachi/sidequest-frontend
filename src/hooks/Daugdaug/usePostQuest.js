// usePostQuest: what the New Quest page needs, and sending it (sample data for now).
import { SAMPLE_CATEGORIES, SAMPLE_EDITABLE } from '../../data/Daugdaug/postQuest.js'

function usePostQuest(editId) {
  const quest = editId ? SAMPLE_EDITABLE.find((q) => q.id === editId) || null : null

  // The same shape the backend answers with, so the page can use saved.reward.
  async function submit(form) {
    console.log('Quest to send in the database step:', form)
    return { id: editId || Date.now(), reward: Number(form.reward), status: 'PENDING' }
  }

  return {
    categories: SAMPLE_CATEGORIES,
    quest,
    loading: false,
    error: editId && !quest ? 'Quest ' + editId + ' not found' : '',
    submit,
  }
}

export default usePostQuest
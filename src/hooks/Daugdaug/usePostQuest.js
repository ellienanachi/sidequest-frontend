// usePostQuest: what the New Quest page needs, and sending it.

import { useEffect, useState } from 'react'
import { getJson, postJson, putJson } from '../../utils/api.js'
import { getCategories } from '../../utils/lookups.js'

function usePostQuest(editId) {
  // editId: undefined = nothing loaded yet. null = a new quest, a number = editing that quest.
  const [result, setResult] = useState({ editId: undefined, categories: [], quest: null, error: '' })

  useEffect(() => {
    let ignore = false

    async function loadForm() {
      try {
        const [categories, quest] = await Promise.all([
          getCategories(),
          editId ? getJson('/quests/' + editId) : null,
        ])
        if (!ignore) setResult({ editId, categories, quest, error: '' })
      } catch (err) {
        if (!ignore) setResult({ editId, categories: [], quest: null, error: err.message })
      }
    }

    loadForm()
    return () => {
      ignore = true
    }
  }, [editId])

  // form: { categoryId, title, description, reward, location, deadline, photoUrl } as typed.
  async function submit(form) {
    const body = {
      categoryId: Number(form.categoryId),
      title: form.title.trim(),
      description: form.description.trim(),
      reward: Number(form.reward),
      location: form.location.trim(),
      deadline: form.deadline + ':00',
    }
    const photo = form.photoUrl.trim()

    if (editId) {
      // imageUrls null keeps the photos it has; a list replaces them.
      return putJson('/quests/' + editId, { ...body, imageUrls: photo ? [photo] : null })
    }
    const quest = await postJson('/quests', body)
    if (photo) await postJson('/quests/' + quest.id + '/photos', { urls: [photo] })
    return quest
  }

  return {
    categories: result.categories,
    quest: result.quest,
    loading: result.editId !== editId,
    error: result.error,
    submit,
  }
}

export default usePostQuest
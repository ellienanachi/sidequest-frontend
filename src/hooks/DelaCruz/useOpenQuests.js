//   GET /api/quests       every quest, any status, so we keep only the OPEN ones
//   GET /api/categories   for the category pills
import { useEffect, useState } from 'react'
import { getJson } from '../../utils/api.js'
import { getCategories, withNames } from '../../utils/lookups.js'

export default function useOpenQuests() {
  const [quests, setQuests] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadQuests() {
      try {
        const [all, categoryData] = await Promise.all([getJson('/quests'), getCategories()])
        const open = await withNames(all.filter((quest) => quest.status === 'OPEN'))
        if (!ignore) {
          setQuests(open)
          setCategories(categoryData)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadQuests()
    return () => {
      ignore = true
    }
  }, [])

  return { quests, categories, loading, error }
}
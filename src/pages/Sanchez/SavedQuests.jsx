// Saved Quests: the quests you bookmarked on the quest page, to come back to later.
//   GET    /api/saved-quests/user/{you}   your bookmarks: [{ id, userId, questId, savedAt }]
//   GET    /api/quests                    the quests themselves (with names from lookups.js)
//   DELETE /api/saved-quests/{id}         remove one bookmark
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { deleteJson, getJson } from '../../utils/api.js'
import { withNames } from '../../utils/lookups.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import SavedQuestRow from '../../components/Sanchez/saved/SavedQuestRow.jsx'

function SavedQuests() {
  const [items, setItems] = useState([]) // [{ saved, quest }], newest bookmark first
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadSaved() {
      try {
        const savedList = await getJson('/saved-quests/user/' + CURRENT_USER_ID)
        const quests = await withNames(await getJson('/quests'))

        // Put each bookmark next to its quest.
        const list = []
        for (const saved of savedList) {
          const quest = quests.find((q) => q.id === saved.questId)
          if (quest) {
            list.push({ saved: saved, quest: quest })
          }
        }
        // Newest bookmark first: a bigger id was saved later.
        list.sort((a, b) => b.saved.id - a.saved.id)

        if (!ignore) setItems(list)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadSaved()
    return () => {
      ignore = true
    }
  }, [])

  async function handleRemove(savedId) {
    setError('')
    try {
      await deleteJson('/saved-quests/' + savedId)
      // Keep every bookmark except the removed one.
      setItems(items.filter((item) => item.saved.id !== savedId))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar />
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Saved Quests</h1>
        <p className="text-lg">Quests you bookmarked to come back to</p>
      </div>

      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        {loading && <p className="text-lg text-[#f5f0e6]">Loading saved quests...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="rounded-[17px] bg-[#f5f0e6] p-8 text-center text-lg">
            Nothing saved yet. Tap the bookmark on a quest to keep it here.{' '}
            <Link to="/quests" className="underline">
              Browse quests
            </Link>
          </p>
        )}
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <SavedQuestRow key={item.saved.id} quest={item.quest} savedId={item.saved.id} onRemove={handleRemove} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default SavedQuests
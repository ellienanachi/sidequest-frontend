// New Quest page: /new-quest posts a quest, /new-quest?edit=7 edits quest 7.
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { getMe, saveUser } from '../../currentUser.js'
import usePostQuest from '../../hooks/Daugdaug/usePostQuest.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestDetailsForm from '../../components/Daugdaug/newquest/QuestDetailsForm.jsx'
import RewardPanel from '../../components/Daugdaug/newquest/RewardPanel.jsx'
import { sizeFor } from '../../components/Daugdaug/newquest/sizeFor.js'

const EMPTY = { title: '', description: '', categoryId: '', location: '', deadline: '', reward: '', photoUrl: '' }

function fromQuest(quest) {
  return {
    title: quest.title,
    description: quest.description || '',
    categoryId: String(quest.categoryId),
    location: quest.location === 'Anywhere' ? '' : quest.location,
    deadline: quest.deadline ? quest.deadline.slice(0, 16) : '',
    reward: String(quest.reward),
    photoUrl: '',
  }
}

//edge cases
function findProblem(form) {
  if (!form.title.trim()) return 'Give your quest a title.'
  if (!form.categoryId) return 'Choose a category.'
  if (!(Number(form.reward) >= 30)) return 'The reward must be at least ₱30.'
  if (!form.deadline) return 'Choose a deadline.'
  if (new Date(form.deadline) <= new Date()) return 'The deadline must be in the future.'
  return ''
}

function NewQuest() {
  const me = getMe()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('edit') ? Number(searchParams.get('edit')) : null
  const { categories, quest, loading, error, submit } = usePostQuest(editId)

  const [form, setForm] = useState(null) // null for now
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  if (loading) return <p className="p-10 text-center text-lg">Loading...</p>
  if (error) return <p className="p-10 text-center text-lg text-[#8a2f2f]">{error}</p>
  if (editId && quest.posterId !== me.id) {
    return <p className="p-10 text-center text-lg text-[#8a2f2f]">You can only edit your own quests.</p>
  }

  const shown = form || (quest ? fromQuest(quest) : EMPTY)

  function handleChange(name, value) {
    setForm({ ...shown, [name]: value })
    setProblem('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = findProblem(shown)
    if (found) {
      setProblem(found)
      return
    }
    setBusy(true)
    try {
      const saved = await submit(shown)
      // Posting spent energy; keep the saved account's number right (editing is free).
      if (!editId) saveUser({ ...me, energy: me.energy - sizeFor(saved.reward).energy })
      // My Quests shows it as "Pending approval" until an admin decides.
      navigate('/my-quests')
    } catch (err) {
      setProblem(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar />
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">{editId ? 'Edit your quest' : 'Post a New Quest'}</h1>
        <p className="text-lg">An admin reviews new quests before they appear on the Quest Board.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <QuestDetailsForm form={shown} categories={categories} onChange={handleChange} />
        <div className="flex flex-col gap-3">
          <RewardPanel
            form={shown}
            onChange={handleChange}
            energy={me.energy}
            editing={Boolean(editId)}
            busy={busy}
            onCancel={() => navigate(-1)}
          />
          {problem && (
            <p role="alert" className="rounded-[12px] bg-[#f3dcd6] px-4 py-3 text-base text-[#8a2f2f]">
              {problem}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default NewQuest
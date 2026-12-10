// New Quest page: /new-quest posts a quest, /new-quest?edit=7 edits quest 7.
// A new quest waits for an admin (PENDING) before it shows on the Quest Board.
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { getMe, saveUser } from '../../currentUser.js'
import { getJson, postJson, putJson } from '../../utils/api.js'
import { getCategories } from '../../utils/lookups.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestDetailsForm from '../../components/Daugdaug/newquest/QuestDetailsForm.jsx'
import RewardPanel from '../../components/Daugdaug/newquest/RewardPanel.jsx'
import { sizeFor } from '../../components/Daugdaug/newquest/sizeFor.js'

const EMPTY = { title: '', description: '', categoryId: '', location: '', deadline: '', reward: '', photoUrl: '' }

//Quest information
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

  // /new-quest?edit=7 edits quest 7. Plain /new-quest posts a new one (editId is null).
  const [searchParams] = useSearchParams()
  let editId = null
  if (searchParams.get('edit')) {
    editId = Number(searchParams.get('edit'))
  }

  const [categories, setCategories] = useState([])
  const [quest, setQuest] = useState(null) // the quest being edited
  const [form, setForm] = useState(EMPTY)
  const [loadedFor, setLoadedFor] = useState('nothing yet') // which editId the form was filled for
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadForm() {
      try {
        const categoryData = await getCategories()
        let questData = null
        if (editId) {
          questData = await getJson('/quests/' + editId)
        }
        if (!ignore) {
          setCategories(categoryData)
          setQuest(questData)
          if (questData) {
            setForm(fromQuest(questData))
          } else {
            setForm(EMPTY)
          }
          setError('')
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoadedFor(editId)
    }

    loadForm()
    return () => {
      ignore = true
    }
  }, [editId])

  // Still loading, or the address changed to another quest that hasn't loaded yet.
  if (loadedFor !== editId) {
    return <p className="p-10 text-center text-lg">Loading...</p>
  }
  if (error) {
    return <p className="p-10 text-center text-lg text-[#8a2f2f]">{error}</p>
  }
  if (editId && quest.posterId !== me.id) {
    return <p className="p-10 text-center text-lg text-[#8a2f2f]">You can only edit your own quests.</p>
  }

  // One handler for every box: name says which one changed.
  function handleChange(name, value) {
    setForm({ ...form, [name]: value })
    setProblem('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = findProblem(form)
    if (found) {
      setProblem(found)
      return
    }

    const body = {
      categoryId: Number(form.categoryId),
      title: form.title.trim(),
      description: form.description.trim(),
      reward: Number(form.reward),
      location: form.location.trim(),
      deadline: form.deadline + ':00',
    }
    const photo = form.photoUrl.trim()

    setBusy(true)
    try {
      if (editId) {
        // imageUrls null keeps the photos it has; a list replaces them. Editing is free.
        let imageUrls = null
        if (photo) {
          imageUrls = [photo]
        }
        await putJson('/quests/' + editId, { ...body, imageUrls: imageUrls })
      } else {
        const created = await postJson('/quests', body)
        if (photo) {
          await postJson('/quests/' + created.id + '/photos', { urls: [photo] })
        }
        // Posting spent energy; keep the saved account's number right.
        saveUser({ ...me, energy: me.energy - sizeFor(created.reward).energy })
      }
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
        <QuestDetailsForm form={form} categories={categories} onChange={handleChange} />
        <div className="flex flex-col gap-3">
          <RewardPanel
            form={form}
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
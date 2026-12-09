import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Filter, Search } from 'lucide-react'

function SearchBar({ value, onChange, onSubmit, onFilterClick, filterActive, placeholder = 'Look something up!' }) {
  const [ownText, setOwnText] = useState('')
  const navigate = useNavigate()
  // A page can control the text itself (value + onChange), like the Quest Board does.
  // Otherwise the search bar keeps its own text.
  let text = ownText
  if (value !== undefined) {
    text = value
  }

  function handleChange(e) {
    if (onChange) {
      onChange(e.target.value)
    } else {
      setOwnText(e.target.value)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (onSubmit) {
      onSubmit(text)
    } else {
      // Anywhere else, searching opens the Quest Board with the words in the address.
      navigate('/quests?q=' + encodeURIComponent(text.trim()))
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex flex-1 items-center gap-3">
      <button
        type="submit"
        aria-label="Search"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-[#7f8c6a] text-[#1e3b2f] hover:bg-[#6d7a59]"
      >
        <Search size={22} />
      </button>
      <label className="flex flex-1 items-center gap-2 rounded-full border-2 border-[#1e3b2f] px-5 py-2">
        <input
          value={text}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full bg-transparent text-lg outline-none placeholder:text-[#7f8c6a]"
        />
        <button
          type="button"
          onClick={onFilterClick}
          aria-label="Filters"
          aria-pressed={Boolean(filterActive)}
          className={filterActive ? 'rounded-full bg-[#1e3b2f] p-1 text-[#f5f0e6]' : 'p-1'}
        >
          <Filter size={20} />
        </button>
      </label>
    </form>
  )
}

export default SearchBar
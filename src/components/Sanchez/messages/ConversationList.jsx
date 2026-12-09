import { useState } from 'react'
import { Search } from 'lucide-react'
import ConversationItem from './ConversationItem.jsx'

function ConversationList({ conversations, openQuestId, onOpen }) {
  const [search, setSearch] = useState('')

  // Only the chats whose name or quest title has the search text (small and capital letters match).
  const query = search.trim().toLowerCase()
  const shown = conversations.filter(
    (conversation) =>
      conversation.otherUserName.toLowerCase().includes(query) ||
      conversation.questTitle.toLowerCase().includes(query)
  )

  return (
    <div className="flex flex-col gap-3.5">
      <label className="flex items-center gap-2 rounded-[26px] bg-[#fbf8f2] px-3.5 py-3">
        <Search size={22} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or quest"
          className="w-full bg-transparent text-lg outline-none placeholder:text-[#1e3b2f]"
        />
      </label>

      {conversations.length === 0 && (
        <p>No chats yet. A chat starts when someone accepts your quest, or you accept one.</p>
      )}
      {conversations.length > 0 && shown.length === 0 && <p>No chats match &quot;{search}&quot;.</p>}

      <ul className="flex flex-col gap-3.5">
        {shown.map((conversation) => (
          <ConversationItem
            key={conversation.questId}
            conversation={conversation}
            isOpen={conversation.questId === openQuestId}
            onOpen={onOpen}
          />
        ))}
      </ul>
    </div>
  )
}

export default ConversationList
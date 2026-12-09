import Avatar from '../common/Avatar.jsx'

function ConversationItem({ conversation, isOpen, onOpen }) {
  // When the last message was sent: the time if it was today, otherwise the date.
  let when = ''
  if (conversation.lastSentAt) {
    const sent = new Date(conversation.lastSentAt)
    const isToday = sent.toDateString() === new Date().toDateString()
    if (isToday) {
      when = sent.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    } else {
      when = sent.toLocaleDateString([], { month: 'short', day: 'numeric' })
    }
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(conversation.questId)}
        className={
          isOpen
            ? 'w-full rounded-[17px] bg-[#1e3b2f] px-3.5 py-3 text-left text-[#fbf8f2]'
            : 'w-full rounded-[17px] border border-[#7f8c6a] bg-[#fbf8f2] px-3.5 py-3 text-left hover:border-[#1e3b2f]'
        }
      >
        <div className="flex items-center gap-2.5">
          <Avatar name={conversation.otherUserName} />
          <span className="flex-1 font-display text-xl font-bold">
            {conversation.otherUserName}
          </span>
          {conversation.unreadCount > 0 && (
            <span className="grid size-6 place-items-center rounded-full bg-[#c8b48a] text-[15px] text-[#1e3b2f]">
              {conversation.unreadCount}
            </span>
          )}
        </div>
        <p className="mt-1.5 truncate">{conversation.questTitle}</p>
        <p className={isOpen ? 'truncate text-lg' : 'truncate text-lg text-[#526044]'}>
          {conversation.lastMessage || <i>No messages yet</i>}
        </p>
        <p
          className={
            isOpen ? 'text-right text-[15px] text-[#c8b48a]' : 'text-right text-[15px] text-[#526044]'
          }
        >
          {conversation.closed ? 'Closed' : when}
        </p>
      </button>
    </li>
  )
}

export default ConversationItem
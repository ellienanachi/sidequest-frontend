// ChatWindow: the right side for the open chat (quest strip, messages, input).
import { Link } from 'react-router'
import { User } from 'lucide-react'
import { CURRENT_USER_ID } from '../../../currentUser.js'
import Avatar from '../common/Avatar.jsx'
import QuestStrip from './QuestStrip.jsx'
import PrivacyNote from './PrivacyNote.jsx'
import MessageBubble from './MessageBubble.jsx'
import ChatEmpty from './ChatEmpty.jsx'
import ChatClosed from './ChatClosed.jsx'
import MessageInput from './MessageInput.jsx'
import ReportButton from './ReportButton.jsx'

function ChatWindow({ conversation, messages, loading, error, onSend, onReport }) {
  if (!conversation) {
    return (
      <section className="grid flex-1 place-items-center rounded-[17px] bg-[#7f8c6a] text-lg">
        Pick a chat on the left.
      </section>
    )
  }

  const myMessages = messages.filter((message) => message.senderId === CURRENT_USER_ID)
  const lastMine = myMessages[myMessages.length - 1]

  return (
    <section
      key={conversation.questId}
      className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-[17px] bg-[#7f8c6a] p-5"
    >
      <div className="flex items-center gap-3">
        <Avatar name={conversation.otherUserName} large />
        <div className="flex-1">
          <p className="font-display text-xl font-bold">{conversation.otherUserName}</p>
          <p className="text-lg">Private chat about this quest</p>
        </div>
        <Link
          to={'/profile/' + conversation.otherUserId}
          aria-label="View profile"
          title="View profile"
          className="grid size-9 place-items-center rounded-full bg-[#fbf8f2]"
        >
          <User size={20} />
        </Link>
        <ReportButton otherUserName={conversation.otherUserName} onReport={onReport} />
      </div>

      <QuestStrip conversation={conversation} />

      <div className="flex-1 overflow-y-auto py-2">
        {loading && <p>Loading messages...</p>}
        {error && <p className="text-[#8f2d2d]">{error}</p>}
        {!loading && !error && messages.length === 0 && (
          <ChatEmpty otherUserName={conversation.otherUserName} />
        )}
        <ul className="flex flex-col gap-2">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isMine={message.senderId === CURRENT_USER_ID}
              showSeen={message === lastMine && message.readAt !== null}
            />
          ))}
        </ul>
      </div>

      <PrivacyNote otherUserName={conversation.otherUserName} />
      {conversation.closed ? <ChatClosed /> : <MessageInput onSend={onSend} />}
    </section>
  )
}

export default ChatWindow
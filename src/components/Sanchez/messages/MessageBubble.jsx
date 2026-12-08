// MessageBubble: one message, mine or theirs, with "Seen" under my last one.
function MessageBubble({ message, isMine, showSeen }) {
  const time = new Date(message.sentAt).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <li className={isMine ? 'flex flex-col items-end' : 'flex flex-col items-start'}>
      <div
        className={
          isMine
            ? 'max-w-[75%] rounded-[17px] bg-[#1e3b2f] px-3.5 py-2 text-[#fbf8f2]'
            : 'max-w-[75%] rounded-[17px] bg-[#fbf8f2] px-3.5 py-2'
        }
      >
        <p className="text-lg">{message.body}</p>
        <p className={isMine ? 'text-right text-[15px] text-[#c8b48a]' : 'text-right text-[15px]'}>
          {time}
        </p>
      </div>
      {showSeen && <span className="text-[15px]">Seen</span>}
    </li>
  )
}

export default MessageBubble
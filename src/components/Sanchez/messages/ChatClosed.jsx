// ChatClosed: shown instead of the input when the chat is read-only (closed: true).
function ChatClosed() {
  return (
    <p className="rounded-[26px] bg-[#ddd6c3] px-5 py-3 text-center text-[#1e3b2f]">
      This chat is closed because the quest was cancelled or refunded. You can still read it.
    </p>
  )
}

export default ChatClosed
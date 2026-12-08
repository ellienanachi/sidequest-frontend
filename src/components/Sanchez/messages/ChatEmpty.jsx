// ChatEmpty: shown when a chat has no messages yet.
function ChatEmpty({ otherUserName }) {
  return (
    <p className="py-8 text-center text-lg text-[#1e3b2f]">
      No messages yet. Say hi to {otherUserName}!
    </p>
  )
}

export default ChatEmpty
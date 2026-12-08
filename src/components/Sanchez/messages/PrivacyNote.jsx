// PrivacyNote: the short note about who can see this chat.
import { Lock } from 'lucide-react'

function PrivacyNote({ otherUserName }) {
  // "Carlo Dizon" -> "Carlo"
  const firstName = otherUserName.split(' ')[0]

  return (
    <p className="flex items-center justify-center gap-1.5 text-[#1e3b2f]">
      <Lock size={16} />
      Only you and {firstName} can see this chat.
    </p>
  )
}

export default PrivacyNote
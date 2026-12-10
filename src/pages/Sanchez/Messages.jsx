// Messages page: the only part of this page that fetches. Uses the /api/messages endpoints and POST /api/reports.
// /messages?quest=9 opens the chat about quest 9 straight away (the Message buttons on My Quests and the quest page).
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { getJson, postJson } from '../../utils/api.js'
import ConversationList from '../../components/Sanchez/messages/ConversationList.jsx'
import ChatWindow from '../../components/Sanchez/messages/ChatWindow.jsx'

function Messages() {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // /messages?quest=9 gives quest = '9'. Plain /messages has no quest: no chat open yet.
  const [searchParams] = useSearchParams()
  let startQuestId = null
  if (searchParams.get('quest')) {
    startQuestId = Number(searchParams.get('quest'))
  }

  const [openQuestId, setOpenQuestId] = useState(startQuestId)
  const [messages, setMessages] = useState([])
  const [chatLoading, setChatLoading] = useState(startQuestId !== null)
  const [chatError, setChatError] = useState('')

  // 1. Load the conversation list once, when the page first shows.
  useEffect(() => {
    let ignore = false

    async function loadConversations() {
      try {
        const data = await getJson('/messages/conversations?userId=' + CURRENT_USER_ID)
        if (!ignore) setConversations(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadConversations()
    return () => {
      ignore = true
    }
  }, [])

  // 2. Load the open chat every time openQuestId changes.
  useEffect(() => {
    if (openQuestId === null) {
      return
    }
    let ignore = false

    async function loadChat() {
      try {
        const thread = await getJson(
          '/messages?questId=' + openQuestId + '&userId=' + CURRENT_USER_ID
        )
        if (!ignore) setMessages(thread)

        // Opening the chat marks the other person's messages as read.
        await postJson('/messages/read', { questId: openQuestId, userId: CURRENT_USER_ID })

        // Load the chat list again, so this chat's unread number goes away.
        const list = await getJson('/messages/conversations?userId=' + CURRENT_USER_ID)
        if (!ignore) setConversations(list)
      } catch (err) {
        if (!ignore) setChatError(err.message)
      }
      if (!ignore) setChatLoading(false)
    }

    loadChat()
    return () => {
      ignore = true
    }
  }, [openQuestId])

  function handleOpen(questId) {
    if (questId === openQuestId) {
      return
    }
    setOpenQuestId(questId)
    setMessages([])
    setChatError('')
    setChatLoading(true)
  }

  async function handleSend(body) {
    const message = await postJson('/messages', {
      questId: openQuestId,
      senderId: CURRENT_USER_ID,
      body: body,
    })
    setMessages([...messages, message])
    setConversations(
      conversations.map((conversation) =>
        conversation.questId === openQuestId
          ? { ...conversation, lastMessage: message.body, lastSentAt: message.sentAt }
          : conversation
      )
    )
  }

  const openConversation = conversations.find(
    (conversation) => conversation.questId === openQuestId
  )

  async function handleReport(targetType, reason) {
    // What the report is about: the person, the quest, or this job (the acceptance) for a dispute.
    let targetId = openConversation.otherUserId
    if (targetType === 'QUEST') {
      targetId = openQuestId
    }
    if (targetType === 'ACCEPTANCE') {
      targetId = openConversation.acceptanceId
    }
    await postJson('/reports', {
      reporterId: CURRENT_USER_ID,
      targetType: targetType,
      targetId: targetId,
      reason: reason,
    })
  }

  // On a phone the chat list sits above the chat. From md up they are side by side.
  return (
    <div className="flex flex-col gap-4 md:h-[calc(100vh-72px)]">
      <h1 className="font-display text-4xl">Messages</h1>
      <div className="flex min-h-0 flex-1 flex-col gap-5 md:flex-row">
        <aside className="max-h-64 overflow-y-auto rounded-[17px] border-[3px] border-[#1e3b2f] p-4 md:max-h-none md:w-[345px] md:shrink-0">
          {loading && <p>Loading chats...</p>}
          {error && <p className="text-[#8f2d2d]">{error}</p>}
          {!loading && !error && (
            <ConversationList
              conversations={conversations}
              openQuestId={openQuestId}
              onOpen={handleOpen}
            />
          )}
        </aside>

        <ChatWindow
          conversation={openConversation}
          messages={messages}
          loading={chatLoading}
          error={chatError}
          onSend={handleSend}
          onReport={handleReport}
        />
      </div>
    </div>
  )
}

export default Messages
// AccountNotice: a notice when accountStatus is PENDING, SUSPENDED or BANNED.
const TEXT = {
  PENDING: 'This student ID is still waiting for an admin to check it.',
  SUSPENDED: 'This account is suspended. It cannot post or accept quests until an admin reinstates it.',
  BANNED: 'This account is banned.',
}

function AccountNotice({ accountStatus }) {
  const text = TEXT[accountStatus]
  // ACTIVE (or anything else) has no entry, so there's no notice.
  if (!text) return null

  // Waiting for an ID check isn't a punishment, so it's tan instead of red.
  const colors =
    accountStatus === 'PENDING' ? 'border-[#c8b48a] text-[#1e3b2f]' : 'border-[#8f2d2d] text-[#8f2d2d]'

  return <p className={'rounded-[17px] border-[3px] bg-[#fbf8f2] p-4 text-lg ' + colors}>{text}</p>
}

export default AccountNotice
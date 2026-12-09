import { Lock, Palette, Shield, Sprout, SquareUser } from 'lucide-react'

export const SETTINGS_SECTIONS = [
  {
    title: 'CUSTOMIZE',
    tabs: [
      { id: 'account', label: 'Account', Icon: SquareUser, keywords: 'name email program year location profile' },
      { id: 'preferences', label: 'Preferences', Icon: Sprout, keywords: 'notifications messages location discovery' },
      { id: 'appearance', label: 'Appearance', Icon: Palette, keywords: 'text size font large' },
    ],
  },
  {
    title: 'PRIVACY & SAFETY',
    tabs: [
      { id: 'privacy', label: 'Privacy', Icon: Lock, keywords: 'visibility completed precise data download delete' },
      { id: 'security', label: 'Security', Icon: Shield, keywords: 'password two-step login alerts sessions sign out device' },
    ],
  },
]
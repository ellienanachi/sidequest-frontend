import { useContext, useEffect, useState } from 'react'
import {
  Bell,
  Bookmark,
  ChevronRight,
  CircleUser,
  ClipboardCheck,
  DoorOpen,
  Flag,
  Laugh,
  Menu,
  Plus,
  Settings,
  Target,
  Users,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { getMe, logOut } from '../../../currentUser.js'
import { getJson } from '../../../utils/api.js'
import { SettingsContext } from '../../../SettingsContext.js'

// The links a student sees.
const STUDENT_SECTIONS = [
  {
    title: 'General',
    links: [
      { to: '/home', label: 'Home', Icon: Menu },
      { to: '/quests', label: 'Quests', Icon: Target },
      { to: '/my-quests', label: 'My Quests', Icon: Target },
      { to: '/new-quest', label: 'New Quest', Icon: Plus },
      { to: '/saved', label: 'Saved Quests', Icon: Bookmark },
    ],
  },
  {
    title: 'Communication',
    links: [{ to: '/messages', label: 'Messages', Icon: Laugh }],
  },
  {
    title: 'System',
    links: [
      { to: '/settings', label: 'Settings', Icon: Settings },
      { to: '/notifications', label: 'Notifications', Icon: Bell },
    ],
  },
]

// The links an admin sees. Admins only moderate, so they get nothing else.
const ADMIN_SECTIONS = [
  {
    title: 'Admin',
    links: [
      { to: '/admin/reports', label: 'Reports', Icon: Flag },
      { to: '/admin/quests', label: 'Quest approval', Icon: ClipboardCheck },
      { to: '/admin/users', label: 'Users', Icon: Users },
    ],
  },
]

const LINK = 'flex w-full items-center gap-3 py-1.5 text-xl'

// One sidebar link. isActive is true when it is the page you are on:
// then it turns gold and gets the little arrow.
// badge is the number drawn next to the label (0 draws nothing).
function SideLink({ to, label, Icon, badge, isActive, onClick }) {
  let className = LINK + ' text-[#f5f0e6] hover:text-[#c8b48a]'
  let arrowClass = 'invisible'
  if (isActive) {
    className = LINK + ' text-[#c8b48a]'
    arrowClass = ''
  }

  return (
    <Link to={to} className={className} onClick={onClick}>
      <ChevronRight size={20} className={arrowClass} />
      <Icon size={24} />
      <span className="flex-1">{label}</span>
      {badge > 0 && (
        <span className="grid min-w-6 place-items-center rounded-full bg-[#c8b48a] px-1.5 text-[15px] text-[#1e3b2f]">
          {badge}
        </span>
      )}
    </Link>
  )
}

// /quests is also the active link on /quests/4, and /settings on /settings/privacy.
function isOnPage(pathname, to) {
  return pathname === to || pathname.startsWith(to + '/')
}

function Nav() {
  const me = getMe()
  const isAdmin = me.role === 'ADMIN'
  const { pathname } = useLocation()
  const { settings } = useContext(SettingsContext)
  const [unread, setUnread] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false) // only used on phones

  // Quest notifications switched off in Settings: no number on the sidebar.
  let badge = unread
  if (!settings.questNotifications) {
    badge = 0
  }

  // Count the unread notifications again every time the page changes.
  //   GET /api/notifications/user/{me}/unread-count  ->  {"count": 2}
  useEffect(() => {
    // Admins get no Notifications link, so there is nothing to count.
    if (isAdmin) {
      return
    }
    let ignore = false

    async function loadUnread() {
      try {
        const data = await getJson('/notifications/user/' + me.id + '/unread-count')
        if (!ignore) setUnread(data.count)
      } catch (err) {
        // No badge if it can't load. The Notifications page shows the error.
        console.log(err.message)
      }
    }

    loadUnread()
    return () => {
      ignore = true
    }
  }, [pathname, isAdmin, me.id])

  let sections = STUDENT_SECTIONS
  let homePage = '/home'
  if (isAdmin) {
    sections = ADMIN_SECTIONS
    homePage = '/admin/quests'
  }

  // On a phone the sidebar is hidden until the menu button opens it.
  // From md (768px) up it is always shown, like before.
  let navClass = 'hidden'
  if (menuOpen) {
    navClass = 'flex'
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      {/* Phones only: a top bar with the menu button */}
      <div className="flex items-center justify-between rounded-[17px] bg-[#1e3b2f] px-5 py-3 md:hidden">
        <Link to={homePage} onClick={closeMenu} className="font-display text-2xl text-[#f5f0e6]">
          SIDE QUEST
        </Link>
        <button
          type="button"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 text-[#f5f0e6]"
        >
          {badge > 0 && !menuOpen && (
            <span className="grid min-w-6 place-items-center rounded-full bg-[#c8b48a] px-1.5 text-[15px] text-[#1e3b2f]">
              {badge}
            </span>
          )}
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <nav className={navClass + ' flex-col rounded-[17px] bg-[#1e3b2f] px-6 py-6 md:sticky md:top-9 md:flex md:h-[calc(100vh-72px)] md:w-[269px] md:shrink-0 md:overflow-y-auto'}>
        <Link to={homePage} className="hidden font-display text-[32px] leading-10 text-[#f5f0e6] md:block">
          SIDE
          <br />
          QUEST
        </Link>

        {sections.map((section) => (
          <div key={section.title} className="mb-6 md:mt-6 md:mb-0">
            <p className="mb-1 text-base text-[#7f8c6a]">{section.title}</p>
            {section.links.map((link) => (
              <SideLink
                key={link.to}
                to={link.to}
                label={link.label}
                Icon={link.Icon}
                badge={link.to === '/notifications' ? badge : 0}
                isActive={isOnPage(pathname, link.to)}
                onClick={closeMenu}
              />
            ))}
          </div>
        ))}

        <div className="md:mt-auto md:pt-6">
          <SideLink
            to="/profile"
            label="Profile"
            Icon={CircleUser}
            badge={0}
            isActive={isOnPage(pathname, '/profile')}
            onClick={closeMenu}
          />
          <button type="button" onClick={logOut} className={LINK + ' text-[#f5f0e6] hover:text-[#c8b48a]'}>
            <ChevronRight size={20} className="invisible" />
            <DoorOpen size={24} />
            Log Out
          </button>
        </div>
      </nav>
    </>
  )
}

export default Nav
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
} from 'lucide-react'

const SECTIONS = [
  {
    title: 'General',
    links: [
      { href: '#/home', label: 'Home', Icon: Menu },
      { href: '#/quests', label: 'Quests', Icon: Target },
      { href: '#/my-quests', label: 'My Quests', Icon: Target },
      { href: '#/new-quest', label: 'New Quest', Icon: Plus },
      { href: '#/saved', label: 'Saved Quests', Icon: Bookmark },
    ],
  },
  {
    title: 'Communication',
    links: [{ href: '#/messages', label: 'Messages', Icon: Laugh }],
  },
  {
    title: 'System',
    links: [
      { href: '#/settings', label: 'Settings', Icon: Settings },
      { href: '#/notifications', label: 'Notifications', Icon: Bell },
    ],
  },
  {
    title: 'Admin',
    links: [
      { href: '#/admin/reports', label: 'Reports', Icon: Flag },
      { href: '#/admin/quests', label: 'Quest approval', Icon: ClipboardCheck },
      { href: '#/admin/users', label: 'Users', Icon: Users },
    ],
  },
]

function NavLink({ href, label, Icon, isCurrent }) {

  return (
    <a
      href={href}
      className={
        isCurrent
          ? 'flex items-center gap-3 py-1.5 text-xl text-[#c8b48a]'
          : 'flex items-center gap-3 py-1.5 text-xl text-[#f5f0e6] hover:text-[#c8b48a]'
      }
    >
      <ChevronRight size={20} className={isCurrent ? '' : 'invisible'} />
      <Icon size={24} />
      {label}
    </a>
  )
}

function Nav({ hash }) {
  return (
    <nav className="sticky top-9 flex h-[calc(100vh-72px)] w-[269px] shrink-0 flex-col overflow-y-auto rounded-[17px] bg-[#1e3b2f] px-6 py-6">
      <a href="#/messages" className="font-display text-[32px] leading-10 text-[#f5f0e6]">
        SIDE
        <br />
        QUEST
      </a>

      {SECTIONS.map((section) => (
        <div key={section.title} className="mt-6">
          <p className="mb-1 text-base text-[#7f8c6a]">{section.title}</p>
          {section.links.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              Icon={link.Icon}
              isCurrent={hash.startsWith(link.href)}
            />
          ))}
        </div>
      ))}

      <div className="mt-auto pt-6">
        <NavLink
          href="#/profile"
          label="Profile"
          Icon={CircleUser}
          isCurrent={hash.startsWith('#/profile')}
        />
        <NavLink href="#/landing" label="Log Out" Icon={DoorOpen} isCurrent={false} />
      </div>
    </nav>
  )
}

export default Nav
import {
  Bell,
  Bookmark,
  ChevronRight,
  CircleUser,
  ClipboardCheck,
  DoorOpen,
  Flag,
  IdCard,
  Laugh,
  Menu,
  Plus,
  Settings,
  Target,
  Users,
} from "lucide-react";
import { Link, NavLink } from "react-router";
import { logOut } from "../../../currentUser.js";

const SECTIONS = [
  {
    title: "General",
    links: [
      { to: "/home", label: "Home", Icon: Menu },
      { to: "/quests", label: "Quests", Icon: Target },
      { to: "/my-quests", label: "My Quests", Icon: Target },
      { to: "/new-quest", label: "New Quest", Icon: Plus },
      { to: "/saved", label: "Saved Quests", Icon: Bookmark },
    ],
  },
  {
    title: "Communication",
    links: [{ to: "/messages", label: "Messages", Icon: Laugh }],
  },
  {
    title: "System",
    links: [
      { to: "/settings", label: "Settings", Icon: Settings },
      { to: "/notifications", label: "Notifications", Icon: Bell },
    ],
  },
  {
    title: "Admin",
    links: [
      { to: "/admin/reports", label: "Reports", Icon: Flag },
      { to: "/admin/quests", label: "Quest approval", Icon: ClipboardCheck },
      { to: "/admin/users", label: "Users", Icon: Users },
      { to: "/admin/verifications", label: "ID checks", Icon: IdCard },
    ],
  },
];

// One sidebar link. NavLink knows if its path is the page you're on (isActive),
// and calls both functions below with { isActive }.
function SideLink({ to, label, Icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "flex items-center gap-3 py-1.5 text-xl text-[#c8b48a]"
          : "flex items-center gap-3 py-1.5 text-xl text-[#f5f0e6] hover:text-[#c8b48a]"
      }
    >
      {({ isActive }) => (
        <>
          <ChevronRight size={20} className={isActive ? "" : "invisible"} />
          <Icon size={24} />
          {label}
        </>
      )}
    </NavLink>
  );
}

function Nav() {
  return (
    <nav className="sticky top-9 flex h-[calc(100vh-72px)] w-[269px] shrink-0 flex-col overflow-y-auto rounded-[17px] bg-[#1e3b2f] px-6 py-6">
      <Link
        to="/messages"
        className="font-display text-[32px] leading-10 text-[#f5f0e6]"
      >
        SIDE
        <br />
        QUEST
      </Link>

      {SECTIONS.map((section) => (
        <div key={section.title} className="mt-6">
          <p className="mb-1 text-base text-[#7f8c6a]">{section.title}</p>
          {section.links.map((link) => (
            <SideLink
              key={link.to}
              to={link.to}
              label={link.label}
              Icon={link.Icon}
            />
          ))}
        </div>
      ))}

      <div className="mt-auto pt-6">
        <SideLink to="/profile" label="Profile" Icon={CircleUser} />
        <button
          type="button"
          onClick={logOut}
          className="flex w-full items-center gap-3 py-1.5 text-xl text-[#f5f0e6] hover:text-[#c8b48a]"
        >
          <ChevronRight size={20} className="invisible" />
          <DoorOpen size={24} />
          Log Out
        </button>
      </div>
    </nav>
  );
}

export default Nav;

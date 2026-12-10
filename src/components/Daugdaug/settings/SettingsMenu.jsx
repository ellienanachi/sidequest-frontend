// SettingsMenu: the sage column with the settings tabs. The active tab gets the cream pill.
import { Link, useLocation } from "react-router";
import { SETTINGS_SECTIONS } from "./settingsTab";

function SettingsMenu({ search }){
    const text = search.trim().toLowerCase() //not case sensitive when searching
    const { pathname } = useLocation() // e.g. '/settings/privacy', to light up that tab

    return (
        <>
            <nav className="flex flex-col rounded-[17px] bg-[#7f8c6a] p-4">
            {SETTINGS_SECTIONS.map((section) => {
                const tabs = section.tabs.filter((tab) => (tab.label + ' ' + tab.keywords).toLowerCase().includes(text))
                if (tabs.length === 0) return null
                return (
                <div key={section.title} className="mb-6">
                    <p className="mb-2 text-xs tracking-wide text-[#1e3b2f]">{section.title}</p>
                    {tabs.map((tab) => (
                    <Link
                        key={tab.id}
                        to={'/settings/' + tab.id}
                        className={
                        'mb-1 flex items-center gap-3 rounded-[12px] px-3 py-2 text-lg text-[#1e3b2f] ' +
                        (pathname === '/settings/' + tab.id ? 'bg-[#f5f0e6] shadow-sm' : 'hover:bg-[#f5f0e6]/40')
                        }
                    >
                        <tab.Icon size={20} />
                        {tab.label}
                    </Link>
                    ))}
                </div>
                )
            })}
            <p className="mt-auto pt-10 text-sm text-[#1e3b2f]">
                Make it your Side Quest.
                <br />
                Your space. Your way.
            </p>
            </nav>
        </>
    )
}

export default SettingsMenu;
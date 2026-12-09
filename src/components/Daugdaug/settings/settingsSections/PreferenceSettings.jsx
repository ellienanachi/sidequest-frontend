// PreferenceSettings: notification switches and the discovery location.
import SettingRow from "../SettingsRow"
import SectionTitle from "../SectionTitle"
import SettingsToggle from "../SettingsToggle"

const PLACES = ['CCS Building', 'Library', 'Gym', 'Canteen', 'SSG Office', 'Online'];

function PreferenceSettings({ draft, onChange }){
    return (
        <>
            <SectionTitle>Notifications</SectionTitle>
            <SettingRow title="Quest notifications" description="Receive updates about your quests.">
                <SettingsToggle label="Quest notifications" checked={draft.questNotifications} onChange={(v) => onChange('questNotifications', v)} />
            </SettingRow>
            <SettingRow title="Message notifications" description="Get notified when you receive a new message.">
                <SettingsToggle label="Message notifications" checked={draft.messageNotifications} onChange={(v) => onChange('messageNotifications', v)} />
            </SettingRow>

            <SectionTitle>Discovery</SectionTitle>
            <SettingRow title="Location suggestions" description="Show quests near your selected location.">
                <SettingsToggle label="Location suggestions" checked={draft.locationSuggestions} onChange={(v) => onChange('locationSuggestions', v)} />
            </SettingRow>

            <label className="flex flex-col gap-1 text-base">
                Preferred location
                <select
                value={draft.preferredLocation}
                onChange={(e) => onChange('preferredLocation', e.target.value)}
                className="rounded-[12px] border border-[#ddd6c3] bg-[#fbf8f2] px-4 py-2 text-base"
                >
                <option value="">Choose a location</option>
                {PLACES.map((place) => (
                    <option key={place}>{place}</option>
                ))}
                </select>
                <span className="text-sm text-[#526044]">Choose where you would like to discover your next quest.</span>
            </label>
        </>
    )
}

export default PreferenceSettings;
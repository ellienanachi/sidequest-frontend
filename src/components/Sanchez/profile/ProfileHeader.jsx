// ProfileHeader: name, role, course and year.
import { titleCase } from '../../../utils/format.js'
import VerifiedBadge from './VerifiedBadge.jsx'

// 1 -> "1st", 2 -> "2nd", 3 -> "3rd", 4 -> "4th"
function ordinal(year) {
  if (year === 1) return '1st'
  if (year === 2) return '2nd'
  if (year === 3) return '3rd'
  return year + 'th'
}

function ProfileHeader({ profile }) {
  // The admin has no program or year, so show the role instead.
  const school = profile.program
    ? profile.program + ' · ' + ordinal(profile.yearLevel) + ' year'
    : titleCase(profile.role)

  return (
    <div>
      <h2 className="font-display text-[32px] leading-[44px]">{profile.fullName}</h2>
      <div className="mt-2.5 flex flex-wrap items-center gap-[18px]">
        <p className="text-xl">{school}</p>
        <VerifiedBadge role={profile.role} verified={profile.verified} />
      </div>
    </div>
  )
}

export default ProfileHeader
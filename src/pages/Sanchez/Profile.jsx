// Profile page: fetches GET /api/profiles/{userId}/public and passes the data down to the profile components.
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { getJson } from '../../utils/api.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import AccountNotice from '../../components/Sanchez/profile/AccountNotice.jsx'
import ProfileHeader from '../../components/Sanchez/profile/ProfileHeader.jsx'
import ProfileDetails from '../../components/Sanchez/profile/ProfileDetails.jsx'
import RankProgress from '../../components/Sanchez/profile/RankProgress.jsx'
import RankLadder from '../../components/Sanchez/profile/RankLadder.jsx'
import RatingSummary from '../../components/Sanchez/profile/RatingSummary.jsx'
import ReviewList from '../../components/Sanchez/profile/ReviewList.jsx'

function Profile() {
  // On /profile/3, useParams() gives { userId: '3' }. Plain /profile has no userId: that's me.
  const params = useParams()
  const userId = params.userId ? Number(params.userId) : CURRENT_USER_ID

  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadProfile() {
      try {
        const data = await getJson('/profiles/' + userId + '/public')
        if (!ignore) {
          setProfile(data)
          setError('')
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
    }

    loadProfile()
    return () => {
      ignore = true
    }
  }, [userId])

  if (error) return <p className="text-lg text-[#8f2d2d]">{error}</p>
  // Nothing yet, or still the last person's profile: going from /profile/1 to /profile/4
  // keeps this same Profile on screen, so wait for the new answer.
  if (profile === null || profile.userId !== userId) {
    return <p className="text-lg">Loading profile...</p>
  }

  return (
    <div className="flex flex-col gap-5">
      <SearchBar />
      <h1 className="font-display text-4xl">Adventurer profile</h1>
      <AccountNotice accountStatus={profile.accountStatus} />

      <div className="flex flex-col gap-9 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <section className="rounded-[17px] bg-[#7f8c6a] p-5">
            <ProfileHeader profile={profile} />
            <ProfileDetails profile={profile} />
          </section>
          <RatingSummary
            averageRating={profile.averageRating}
            reviewCount={profile.reviewCount}
            points={profile.rank.points}
          />
          <ReviewList reviews={profile.reviews} />
        </div>

        <div className="flex w-full flex-col gap-[26px] xl:w-[330px]">
          <RankProgress rank={profile.rank} />
          <RankLadder currentLevel={profile.rank.level} />
        </div>
      </div>
    </div>
  )
}

export default Profile
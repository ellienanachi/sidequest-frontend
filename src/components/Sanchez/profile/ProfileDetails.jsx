// ProfileDetails: preferred location and other details.
function ProfileDetails({ profile }) {
  return (
    <p className="mt-2.5 text-lg">
      Preferred location: {profile.preferredLocation || 'Not set'}
    </p>
  )
}

export default ProfileDetails
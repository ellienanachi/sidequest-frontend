// SignUpForm: POST /api/accounts/register. The new account is PENDING: an admin checks it first

import { useState } from 'react'
import { postJson } from '../../../utils/api.js'
import { CIT_EMAIL_ERROR, isCitEmail } from '../../../utils/Daugdaug/citEmail.js'
import { NO_ID_PHOTO } from '../../../utils/Daugdaug/idPhoto.js'
import { AUTH_BUTTON, AUTH_INPUT } from './authStyles.js'

const EMPTY = { fullName: '', email: '', password: '' }

function SignUpForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // One handler for all three boxes: the box's name says which value to change (Lab 5 Step 4).
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isCitEmail(form.email)) {
      setError(CIT_EMAIL_ERROR)
      return
    }
    setBusy(true)
    setError('')
    try {
      const user = await postJson('/accounts/register', { ...form, idPhotoUrl: NO_ID_PHOTO })
      onCreated(user.email)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" required className={AUTH_INPUT} />
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="you@cit.edu"
        required
        className={AUTH_INPUT}
      />
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Make a password"
        autoComplete="new-password"
        required
        className={AUTH_INPUT}
      />
      <button type="submit" disabled={busy} className={AUTH_BUTTON}>
        {busy ? 'Creating...' : 'Join the guild'}
      </button>
      {error && (
        <p role="alert" className="text-center text-base font-bold text-[#8a2f2f]">
          {error}
        </p>
      )}
    </form>
  )
}

export default SignUpForm;
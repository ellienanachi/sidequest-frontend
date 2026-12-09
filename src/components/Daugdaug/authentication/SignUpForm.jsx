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

  // One function for every box: setField('email') returns the onChange for the email box.
  function setField(name) {
    return (e) => setForm({ ...form, [name]: e.target.value })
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
      <input value={form.fullName} onChange={setField('fullName')} placeholder="Full name" required className={AUTH_INPUT} />
      <input
        type="email"
        value={form.email}
        onChange={setField('email')}
        placeholder="you@cit.edu"
        required
        className={AUTH_INPUT}
      />
      <input
        type="password"
        value={form.password}
        onChange={setField('password')}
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
// LoginForm: POST /api/accounts/login with the CIT-U email and password.

import { useState } from 'react'
import { logIn } from '../../../currentUser.js'
import { postJson } from '../../../utils/api.js'
import { CIT_EMAIL_ERROR, isCitEmail } from '../../../utils/Daugdaug/citEmail.js'
import { AUTH_BUTTON, AUTH_INPUT } from './authStyles.js'

function LoginForm({ email, onEmailChange }) {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isCitEmail(email)) {
      setError(CIT_EMAIL_ERROR)
      return
    }
    setBusy(true)
    setError('')
    try {
      const user = await postJson('/accounts/login', { email: email.trim(), password })
      logIn(user)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <input
        type="email"
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        placeholder="Enter your CIT-U email"
        autoComplete="username"
        required
        className={AUTH_INPUT}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        autoComplete="current-password"
        required
        className={AUTH_INPUT}
      />
      <button type="submit" disabled={busy} className={AUTH_BUTTON}>
        {busy ? 'Checking...' : 'That’s me'}
      </button>
      {error && (
        <p role="alert" className="text-center text-base font-bold text-[#8a2f2f]">
          {error}
        </p>
      )}
    </form>
  )
}

export default LoginForm;
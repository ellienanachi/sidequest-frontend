// AuthPanel: what sits in the landing spotlight. Switches between logging in and signing up.
import { useState } from 'react'
import LoginForm from './LoginForm.jsx'
import SignUpForm from './SignUpForm.jsx'
import DemoAccounts from './DemoAccounts.jsx'

function AuthPanel() {
  const [mode, setMode] = useState('login') // 'login', 'signup' or 'created'
  const [email, setEmail] = useState('')

  function handleCreated(createdEmail) {
    setEmail(createdEmail)
    setMode('created')
  }

  if (mode === 'created') {
    return (
        <>
            <div className="flex w-full flex-col gap-4 text-center text-lg text-[#1e3b2f]">
                <p>
                Account created! An admin checks your account next. Once it's approved, log in with your student ID.
                <strong>{email}</strong>.
                </p>
                <button type="button" onClick={() => setMode('login')} className="underline">
                Back to log in
                </button>
            </div>
        </>
    )
  }

  return (
    <>
        <div className="flex w-full flex-col items-center gap-5">
        {mode === 'login' ? (
            <LoginForm email={email} onEmailChange={setEmail} />
        ) : (
            <SignUpForm onCreated={handleCreated} />
        )}

        <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-base text-[#1e3b2f] underline"
        >
            {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
        </button>

        {mode === 'login' && <DemoAccounts onPick={setEmail} />}
        </div>
    </>
  )
}

export default AuthPanel
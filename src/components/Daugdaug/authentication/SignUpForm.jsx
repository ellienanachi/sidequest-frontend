import { useState } from 'react'
import { CIT_EMAIL_ERROR, isCitEmail } from '../../../utils/Daugdaug/citEmail'
import { AUTH_BUTTON, AUTH_INPUT } from './authStyles'

const EMPTY = {fullname: '', email: '', password: ''}

function SignUpForm({ onCreated }){
    const [form, setForm] = useState(EMPTY)
    const [error, setError] = useState('')

    function setField(name){
        return (e) => setForm({...form, [name]: e.target.value })
    }

    function handleSubmit(e){
        e.preventDefault()
        if(!isCitEmail(form.email)){
            setError(CIT_EMAIL_ERROR)
            return
        }
        onCreated(form.email)
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
                <input 
                    value={form.fullname} 
                    placeholder="Full name" 
                    className={AUTH_INPUT} 
                />
                <input 
                    type="email" 
                    value={form.email}
                    onChange={setField('email')}
                    placeholder="you@cit.edu" 
                    required
                    className={AUTH_INPUT} 
                />
                <input type="password"
                    value={form.password}
                    onChange={setField('password')}
                    placeholder="Make a password"
                    autoComplete="new-password"
                    required
                    className={AUTH_INPUT}
                />
                <button type="submit" className={AUTH_BUTTON}>
                    Join the guild
                </button>
                {error && (
                    <p role="alert" className="text-center text-base font-bold text-[#8a2f2f]">
                    {error}
                    </p>
                )}
            </form>
        </>
    )
}

export default SignUpForm;
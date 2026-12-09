import { useState } from 'react'
import { AUTH_BUTTON, AUTH_INPUT } from './authStyles'
import { CIT_EMAIL_ERROR, isCitEmail } from '../../../utils/Daugdaug/citEmail';
import { logIn, standInFor} from '../../../currentUser'

function LoginForm({ email, onEmailChange }){
    const [password, setPassword] = useState('');
    const [error, setError] = useState('')

    function handleSubmit(e){
        e.preventDefault()
        if(!isCitEmail(email)){
            setError(CIT_EMAIL_ERROR)
            return
        }
        else{
            logIn(standInFor(email))
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
                <input 
                    type="email" 
                    value={email}
                    onChange={(e)=>onEmailChange(e.target.value)}
                    placeholder="Enter your CIT-U email" 
                    autoComplete="username" 
                    required
                    className={AUTH_INPUT} 
                />
                <input 
                    type="password" 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    placeholder="Enter your CIT-U email" 
                    autoComplete="current-password" 
                    required
                    className={AUTH_INPUT} 
                />
                <button type="submit" className={AUTH_BUTTON}>
                    That’s me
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

export default LoginForm;
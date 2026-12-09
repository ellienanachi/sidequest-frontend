import { AUTH_BUTTON, AUTH_INPUT } from "./authStyles";

function LoginForm(){
    return (
        <>
            <form className="flex w-full flex-col gap-5">
                <input type="email" placeholder="Enter your CIT-U email" autoComplete="username" className={AUTH_INPUT} />
                <input type="password" placeholder="Enter your password" autoComplete="current-password" className={AUTH_INPUT} />
                <button type="button" className={AUTH_BUTTON}>
                    That’s me
                </button>
            </form>
        </>
    )
}

export default LoginForm;
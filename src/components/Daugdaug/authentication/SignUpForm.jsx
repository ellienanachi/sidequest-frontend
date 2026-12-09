import { AUTH_BUTTON, AUTH_INPUT } from "./authStyles";

function SignUpForm(){
    return (
        <>
            <form className="flex w-full flex-col gap-5">
                <input placeholder="Full name" className={AUTH_INPUT} />
                <input type="email" placeholder="you@cit.edu" className={AUTH_INPUT} />
                <input type="password" placeholder="Make a password" autoComplete="new-password" className={AUTH_INPUT} />
                <button type="button" className={AUTH_BUTTON}>
                    Join the guild
                </button>
            </form>
        </>
    )
}

export default SignUpForm;
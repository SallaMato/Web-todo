import {Link, useNavigate} from "react-router-dom"
import { useUser } from "../context/useUser.js"
import { useState, useEffect } from "react"

export const AuthenticationMode = Object.freeze({
    SignIn: 'Login',
    SignUp: 'SignUp'
})


export default function Authentication({authenticationMode}) {

    const {signUp, signIn} = useUser()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [mode, setMode] = useState(authenticationMode)

       useEffect(() => {
        setMode(authenticationMode)
    }, [authenticationMode])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (mode === AuthenticationMode.SignUp) {
                const response = await signUp(email, password)
                navigate("/signin") // siirry login-sivulle
            } else {
                const response = await signIn(email, password)
                navigate("/") // siirry pääsivulle
            }
        } catch (err) {
            alert(err)
        }
    }


    return (
        <div>
            <h3>{mode === AuthenticationMode.SignIn ? "Sign in" : "Sign up"}</h3>
            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <label>Password</label>
                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <button type="submit">{mode === AuthenticationMode.SignIn ? "Login" : "Submit"}</button>
            </form>

            <Link
                to={mode === AuthenticationMode.SignIn ? "/signup" : "/signin"}
            >
                {mode === AuthenticationMode.SignIn ? "No account? Sign up" : "Already signed up? Sign in"}
            </Link>
        </div>
    )
}


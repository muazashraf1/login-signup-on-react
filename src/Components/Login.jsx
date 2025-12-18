import React, { useState } from 'react'
import { Link, Navigate } from "react-router-dom"
import "../Styling/Login.css"
import { jsxs } from 'react/jsx-runtime';

const initailFields = {
    email: "",
    password: "",
}


function Login() {

    const [formData, setFormData] = useState(initailFields);
    const [redirectToWelcome, setRedirectToWelcome] = useState(false)
    const [error, setError] = useState({})

    const { email, password } = formData


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleValidation = () => {
        let errs = {}

        if (!email) {
            errs.email = "Please enter your email"
        }

        if (!password) {
            errs.password = "Please enter your password"
        }
        else if (password.length < 6) {
            errs.password = "Password must be 6 characters long"
        }

        setError(errs)

        return Object.keys(errs).length === 0
    }


    const handleLogin = (e) => {
        e.preventDefault()

        if (handleValidation()) {
            const users = JSON.parse(localStorage.getItem("users")) || [];
            const matchusers = users.find(user => user.email === email && user.password === password);

            if (matchusers) {
                localStorage.setItem("currentUser", JSON.stringify(matchusers))
                setRedirectToWelcome(true)
            } else {

                setError({ credentials: "Invalid email or password" })
            }
        }

    }

    if (redirectToWelcome) {
        return <Navigate to="/welcome" />
    }
    return (
        <div className='login-container'>
            <div className='login-box'>
                <form onSubmit={handleLogin}>
                    <h2>Welcome Back 👋</h2>
                    <input
                        type="email"
                        placeholder='Enter your email'
                        name='email'
                        value={email}
                        onChange={handleChange}
                    />

                    {error.email && <span>{error.email}</span>}
                    <input
                        type="password"
                        placeholder='Enter your password'
                        name='password'
                        value={password}
                        onChange={handleChange}
                    />
                    {error.password && <span>{error.password}</span>}
                    {error.credentials && <span>{error.credentials}</span>}

                    <button type='submit'>Login</button>
                </form>

                <p>Don’t have an account? <span><Link to="/sign-in">Signup here</Link></span></p>
            </div>

        </div>
    )
}

export default Login
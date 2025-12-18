import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import "../Styling/Signup.css"
import { jsx } from 'react/jsx-runtime';

const initailFields = {
    name: "",
    email: "",
    password: ""
}

function Signup() {

    const [formData, setFormData] = useState(initailFields);
    const { name, email, password } = formData
    const [error, setError] = useState({});
    const [redirectToLogin, setReidrectToLogin] = useState(false);


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }


    const handleValidation = () => {
        const errs = {}


        if (!name) {
            errs.name = "Please enter your name"
        }
        if (!email) {
            errs.email = "Please enetr youe email"
        }
        if (!password) {
            errs.password = "please enter your email"
        }

        return errs;
    }



    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = handleValidation();
        setError(validationErrors);
        if (Object.keys(validationErrors).length > 0) return;

        const allUsers = JSON.parse(localStorage.getItem("users")) || [];
        const alreadyExists = allUsers.find((user) => user.email === email);

        if (alreadyExists) {
            alert("⚠️ Email already registered. Try logging in.");
            return;
        }

        allUsers.push(formData);
        localStorage.setItem("users", JSON.stringify(allUsers));
        alert("✅ Signup successful.");
        setReidrectToLogin(true);
    }

if (redirectToLogin) {
    return <Navigate to="/" />
}




return (
    <div className='signup-container'>
        <div className='signup-box'>
            <form onSubmit={handleSubmit}>
                <h2>Create Account ✨</h2>

                <input
                    type="text"
                    name="name"
                    value={name}
                    placeholder='Enter Your name'
                    onChange={handleChange}
                />
                {error.name && <span>{error.name}</span>}

                <input
                    type="email"
                    name="email"
                    value={email}
                    placeholder='Enter Your email'
                    onChange={handleChange}
                />
                {error.email && <span>{error.email}</span>}

                <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={handleChange}
                    placeholder='Enter Your password'
                />
                {error.password && <span>{error.password}</span>}

                <button type='submit'>SignUp</button>
            </form>

            <p>Already have an account? <span> <Link to="/">Login here</Link></span></p>
        </div>
    </div>
)
}

export default Signup
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import "../Styling/Welcome.css";

function Welcome() {
    const userData = JSON.parse(localStorage.getItem("currentUser")) || [];
    const [logout, setLogout] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        setLogout(true);
    }

    
  if (!userData || logout) {
    return <Navigate to="/" />;
  }

    return (
        <div className='welcome-container'>
            <div className='welcome-box'>
                <h2>🎉 Welcome {userData.name} 🚀</h2>
                <p>You have successfully logged in. Let’s start your journey!</p>
                <div className="button-group">
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                    <button className="dashboard-btn">Go to Dashboard</button>
                </div>
            </div>
        </div>
    )
}

export default Welcome
import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from './Components/Login';
import Signup from './Components/Signup';
import Welcome from './Components/Welcome';

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='sign-in' element={<Signup />} />
      <Route path='welcome' element={<Welcome />} /> 
    </Routes>
    
    
    </>
  )
}

export default App
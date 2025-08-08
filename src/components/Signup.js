import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Signup.css' // import the CSS file

export default function Signup() {
  const [formData, setformData] = useState({ name: "", email: "", password: "" })
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setformData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:4000/users', formData)
      .then(res => {
        console.log(res.data)
        alert("Signup successful!")
        navigate('/login')
      })
      .catch(err => console.log(err))
  }
  const handleRegister=(e)=>{
    navigate('/login')
  }


  return (
    <div className="signup-container">
      <div>
        
      </div>
      <form onSubmit={handleSubmit} className="signup-form">
        <h2 className="signup-title">Sign Up</h2>

        <label className="signup-label">Name</label>
        <input
          type='text'
          name='name'
          value={formData.name}
          onChange={handleChange}
          className="signup-input"
          required
        />

        <label className="signup-label">Email</label>
        <input
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          className="signup-input"
          required
        />

        <label className="signup-label">Password</label>
        <input
          type='password'
          name='password'
          value={formData.password}
          onChange={handleChange}
          className="signup-input"
          required
        />
        <button type='submit' className='Already-user' onClick={handleRegister}
    >Already-User</button>

        <button type='submit' className="signup-button">Sign Up</button>
      </form>

   

    </div>
  )
}

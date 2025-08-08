import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './login.css'
import {  UseUser } from '../context/UserContext'

export default function Login() {
  const [formData, setformData] = useState({ name: "", email: "", password: "" })
  const [users, setUsers] = useState([])
  const [message, setMessage] = useState("")
  const navigate = useNavigate()
  const{addUser}=UseUser()

  useEffect(() => {
    axios.get('http://localhost:4000/users')
      .then(res => setUsers(res.data))
      .catch(err => console.log(err))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setformData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = users.find(x => x.email === formData.email && x.password === formData.password)
    console.log("Found user:", found)
    if (found) {
      setMessage("Login Successfully!")
      alert("Logged in successfully")
      localStorage.setItem("login", true)
      localStorage.setItem("email", formData.email)
      addUser(found)
      navigate('/')
    } else {
      localStorage.setItem("login", false)
      setMessage("Invalid username or password. Try again.")
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Login</h2>
        <label className="login-label">Email</label>
        <input
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          className="login-input"
          required
        />

        <label className="login-label">Password</label>
        <input
          type='password'
          name='password'
          value={formData.password}
          onChange={handleChange}
          className="login-input"
          required
        />

        <button type='submit' className="login-button">Login</button>
        <p className="login-message">{message}</p>
        <button className="login-button" onClick={() => navigate('/signup')}>Register</button>
      </form>
    </div>
  )
}

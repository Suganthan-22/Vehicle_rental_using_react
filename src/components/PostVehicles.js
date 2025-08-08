import React, { useState } from 'react'
import axios from 'axios'
import './PostVehicle.css' // import CSS
import {  UseUser } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

export default function PostVehicles() {
  const {user}=UseUser()
  const [data, setData] = useState({
    no: 0,
    name: "",
    brand: "",
    type: "",
    model: 0,
    price: 0,
    location: "",
    userid: user?.id,
    availble:true
  })
  const handleChange = (e) => {
    const { name, value } = e.target
    setData(prev => ({ ...prev, [name]: value }))
  }
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:4000/Vehicles', data)
      .then(res => {
        alert("Posted Successfully")
        console.log(res.data)
        navigate('/profile')


      })
      .catch(err => {
        console.log("Error", err)
      })
  }

  return (
    <div className="post-container">
    
      <form onSubmit={handleSubmit} className="post-form">
        <h2 className="post-title">Post a Vehicle</h2>

        <label>Registration No</label>
        <input type='number' name='no' value={data.no} onChange={handleChange} required />

        <label>Name</label>
        <input type='text' name='name' value={data.name} onChange={handleChange} required />

        <label>Brand</label>
        <input type='text' name='brand' value={data.brand} onChange={handleChange} required />

        <label>Type</label>
        <input type='text' name='type' value={data.type} onChange={handleChange} required />

        <label>Model Year</label>
        <input type='number' name='model' value={data.model} onChange={handleChange} required />

        <label>Rent Price</label>
        <input type='number' name='price' value={data.price} onChange={handleChange} required />

        <label>Location</label>
        <input type='text' name='location' value={data.location} onChange={handleChange} required />

        <button type='submit' className="post-button">Post Vehicle</button>
      </form>
    </div>
  )
}

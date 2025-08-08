import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UseUser } from '../context/UserContext'
import './RentVehicle.css'

export default function RentVehicle() {
  const [vehicles, setVehicles] = useState({})
  const navigate = useNavigate()
  const { user } = UseUser()
  const vehicleId = localStorage.getItem("vehicleId")
  

  useEffect(() => {
    if (vehicleId) {
      axios.get(`http://localhost:4000/Vehicles/${vehicleId}`)
        .then(res => {
          setVehicles(res.data)
          console.log(res.data)
        })
        .catch(err => console.log(err))
    }
  }, [vehicleId])

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      lic: formData.get('lic'),
      aadhar: formData.get('aadhar'),
      days: Number(formData.get('days')),
      userid: user?.id,
      vid:vehicleId,
      price: Number(vehicles.price)
    }
    vehicles.available=false;
    console.log("hi")
    console.log(vehicles)
      axios.put(`http://localhost:4000/Vehicles/${vehicleId}`,vehicles)
        .then(res => {
          console.log(res)
        })
        .catch(err => console.log(err))
    console.log(vehicles.id)
    console.log(user?.id)
    axios.post('http://localhost:4000/Bookings', data)
      .then(res => {
        // Store booking id in localStorage for payment page
        if (res.data && res.data.id) {
          localStorage.setItem("bookingId", res.data.id);
        }
        alert("Booking Successful");
        navigate('/payment');
      })
      .catch(err => {
        console.log("Error", err);
        alert("Booking Failed");
      })
      
  }

  return (
    <div className="rent-bg">
      <div className="rent-form-container">
        <form onSubmit={handleSubmit}>
          <label>License No:</label>
          <input type='text' name='lic' required />
          <label>Aadhar NO:</label>
          <input type='number' name='aadhar' required />
          <label>Duration in days:</label>
          <input type='number' name='days' required />
          <button type='submit'>submit</button>
        </form>
      </div>
    </div>
  )
}

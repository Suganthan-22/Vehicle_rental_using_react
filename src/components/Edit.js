
import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './Edit.css'; 

export default function Edit() {
 
  const [formData, setformData] = useState({ no: 0, name: "", brand: "", type: "", model: "", price: "", location: "",available:false });
  const { id: vehicleId } = useParams();
  console.log("Vehicle ID:", vehicleId);
  const navigate = useNavigate();

  useEffect(() => {
    if (!vehicleId) return;
    axios.get(`http://localhost:4000/Vehicles/${vehicleId}`)
      .then((res) => {
        setformData(res.data);
        console.log("Vehicle data fetched:", res.data);
      })
      .catch((err) => {
        alert("Error fetching vehicle data");
      });
  }, [vehicleId]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData({ ...formData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:4000/Vehicles/${vehicleId}`, formData)
      .then((res) => {
        alert("Vehicle updated successfully");
        navigate('/profile');
      })
      .catch((err) => {
        alert("Error updating vehicle");
      });
  }

  return (
     
     <div className='edit-form'>
 <form onSubmit={handleSubmit}>
        <div>
          <label>Vehicle No</label>
          <input type="text" name="no" value={formData.no} onChange={handleChange} />
        </div>
        <div>
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div>
          <label>Brand</label>
          <input type="text" name="brand" value={formData.brand} onChange={handleChange} />
        </div>
        <div>
          <label>Type</label>
          <input type="text" name="type" value={formData.type} onChange={handleChange} />
        </div>
        <div>
          <label>Model</label>
          <input type="text" name="model" value={formData.model} onChange={handleChange} />
        </div>
        <div>
          <label>Price</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} />
        </div>
        <div>
          <label>Location</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} />
        </div>
        <br />
        <button type="submit">Update Vehicle</button>
      </form>
    </div>



    
  )
}



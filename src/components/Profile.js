import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UseUser } from '../context/UserContext'; 
import './Profile.css';
export default function Profile() {
  const userEmail = localStorage.getItem("email");
  const [users, setUsers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  const { user } = UseUser(); 
  const userId = user?.id;

  useEffect(() => {
    axios.get('http://localhost:4000/users')
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    axios.get('http://localhost:4000/Vehicles')
      .then(res => setVehicles(res.data))
      .catch(err => console.log(err));
  }, []);
  const currentUser = users.find(user => user.email === userEmail);

  //  Logout function
  const handleLogout = () => {
    localStorage.setItem("login", JSON.stringify(false));
    localStorage.removeItem("email");
    navigate('/login');
  };

  // User's vehicles
  const userVehicles = vehicles.filter(vehicle => vehicle.userid === currentUser?.id);

  //Edit vehicle
  const handleClick = (id) => {
    navigate(`/edit/${id}`);
  };

  //  Delete vehicle
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;

    axios.delete(`http://localhost:4000/Vehicles/${id}`)
      .then(() => {
        alert("Vehicle deleted successfully");
        setVehicles(vehicles.filter(vehicle => vehicle.id !== id));
      })
      .catch(err => {
        console.log(err);
        alert("Error deleting vehicle");
      });
  };

  //  Toggle availability
  const handleAvail = (id, currentStatus) => {
    const newStatus = !currentStatus; // toggle true ↔ false

    axios.patch(`http://localhost:4000/Vehicles/${id}`, { available: newStatus })
      .then(() => {
        alert(`Vehicle marked as ${newStatus ? "Available" : "Booked"}`);
        setVehicles(vehicles.map(v => v.id === id ? { ...v, available: newStatus } : v));
      })
      .catch(() => console.log("Error updating availability"));
  };

  return (
    <div className="profile-bg">
      <div className="profile-container">
        {currentUser ? (
          <div className='profileDetails'>
            <h1 className='profileName'>Profile</h1>
            <h1><strong>Name: </strong>{currentUser.name}</h1>
            <p><strong>Email: </strong>{currentUser.email}</p>
          </div>
        ) : (
          <div className='NotProfile'>
            <p>Loading user profile...</p>
          </div>
        )}
        <button onClick={handleLogout}>Log Out</button>
      </div>

      <div className='userVehicles'>
        <h2>Your Vehicles</h2>
        {userVehicles.length > 0 ? (
          userVehicles.map(vehicle => (
            <div key={vehicle.id} className='vehicleCard'>
              <h3>{vehicle.name}</h3>
              <p>Brand: {vehicle.brand}</p>
              <p>Type: {vehicle.type}</p>
              <p>Model Year: {vehicle.model}</p>
              <p>Rent Price: {vehicle.price}</p>
              <p>Location: {vehicle.location}</p>
              <p>Status: {vehicle.available ? "Available" : "Booked"}</p>

              <button onClick={() => handleClick(vehicle.id)}>Edit</button>
              <button onClick={() => handleDelete(vehicle.id)}>Delete</button>
              <button onClick={() => handleAvail(vehicle.id, vehicle.available)}>
                {vehicle.available ? "Mark as Booked" : "Make it Available"}
              </button>
            </div>
          ))
        ) : (
          <p>No vehicles found.</p>
        )}
      </div>
    </div>
  );
}

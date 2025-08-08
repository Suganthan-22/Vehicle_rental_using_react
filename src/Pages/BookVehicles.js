import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookVehicle.css';

const BookVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get("http://localhost:4000/Vehicles")
      .then((res) => {
        setVehicles(res.data);
      })
      .catch((error) => {
        alert("Error fetching vehicles: " + error);
      });
  }, []);

  const handleRentClick = () => {
    navigate('/rentvehicle');
  };

  return (
    <div className="vehicles-container">
      {vehicles.map((vehicle) => (vehicle.available &&
        <div key={vehicle.id} className="vehicle-card">
          <h3>{vehicle.name}</h3>
          <p><strong>Brand:</strong> {vehicle.brand}</p>
          <p><strong>Type:</strong> {vehicle.type}</p>
          <p><strong>Model:</strong> {vehicle.model}</p>
          <p><strong>Rent Price:</strong> ₹{vehicle.price} / day</p>
          <p><strong>Location:</strong> {vehicle.location}</p>
          <button className="rent-button" onClick={handleRentClick}>Rent</button>
        </div>
      ))}
    </div>
  );
};

export default BookVehicles;

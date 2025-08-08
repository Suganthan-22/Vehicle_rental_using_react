import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './home.css';
import { useNavigate } from 'react-router-dom';
import { UseUser } from '../context/UserContext';

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { user } = UseUser();
  const userId = user?.id;
  console.log(userId);
  const [bookedVehicle, setBookedVehicle] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:4000/Vehicles")
      .then((res) => {
        setVehicles(res.data);
        console.log("Vehicles fetched:", res.data);
      })
      .catch((error) => {
        console.error("Error fetching vehicles:", error);
      });
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleRentClick = (vehicleId) => {
    console.log("Renting vehicle with ID:", vehicleId);
    localStorage.setItem("vehicleId", vehicleId);
    const [bookedVehicle] = vehicles.filter(vehicle => vehicle.id === vehicleId);
    console.log("Booked Vehicle:", bookedVehicle);
    localStorage.setItem("bookedVehicle", JSON.stringify(bookedVehicle));
    setBookedVehicle(true);
    navigate("/rentvehicle");
  };

  // Only show vehicles that are not booked
  const availableVehicles = vehicles.filter(vehicle => !vehicle.setBookedVehicle);
  const filter = availableVehicles.filter((x) => (
    x.name.toLowerCase().includes(search.toLowerCase()) ||
    x.location.toLowerCase().includes(search.toLowerCase()) ||
    x.brand.toLowerCase().includes(search.toLowerCase()) ||
    x.type.toLowerCase().includes(search.toLowerCase())
  ));

  return (
    <div className="home-bg">
      <div className="home-container">
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search Vehicles"
          onChange={handleSearch}
          className="searchbar"
        />

        {/* Vehicles Section */}
        <div className="vehicles-container">
          {(search ? filter : availableVehicles).map((vehicle) => (
            vehicle.available && (
              <div key={vehicle.id} className="vehicle-card">
                <h3>{vehicle.name}</h3>
                <p><strong>Brand:</strong> {vehicle.brand}</p>
                <p><strong>Type:</strong> {vehicle.type}</p>
                <p><strong>Model:</strong> {vehicle.model}</p>
                <p><strong>Rent Price:</strong> ₹{vehicle.price} / day</p>
                <p><strong>Location:</strong> {vehicle.location}</p>
                <button
                  className="rent-button"
                  onClick={() => handleRentClick(vehicle.id)}
                >
                  Rent
                </button>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

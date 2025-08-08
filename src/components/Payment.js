import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UseUser } from '../context/UserContext'
import './Payment.css'

export default function Payment() {
    const [amount, setAmount] = useState(0);
    const [booking, setBooking] = useState({});
    const [vehicle, setVehicle] = useState({});
    const navigate = useNavigate();
    // Get bookingId from localStorage
    const bookingId = localStorage.getItem("bookingId");


    useEffect(() => {
        if (!bookingId) return;
        // Fetch booking details
        axios.get(`http://localhost:4000/Bookings/${bookingId}`)
            .then(res => {
                setBooking(res.data);
                // Optionally fetch vehicle details if needed
                setVehicle({ name: res.data.vehicleName, ...res.data });
                if (res.data.days && res.data.price) {
                    setAmount(Number(res.data.days) * Number(res.data.price));
                }
            })
            .catch(err => {
                console.error("Error fetching booking details", err);
            });
    }, [bookingId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Payment successful!");
        navigate('/profile')
    };

    return (
        <div className="payment-bg">
            <div className="payment-container">
              <h1>Payment</h1>
              <h1>Amount to Pay for the vehicle for {booking?.days} days: ₹{amount}</h1>
                <form onSubmit={handleSubmit}>
                    <label>Card Number:</label>
                    <input type='text' name='cardNumber' required />
                    <label>Expiry Date:</label>
                    <input type='date' name='expiryDate' required />
                    <label>CVV:</label>
                    <input type='text' name='cvv' required />
                    <button type='submit'>Pay Now</button>
                </form>
            </div>
        </div>
    );
}

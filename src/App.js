import React, { useState } from "react";
import { createHotelRooms } from "./data/hotelData";
import { bookRooms } from "./logic/bookingLogic";
import Hotel from "./components/Hotel";
import "./App.css";

function App() {
  const [rooms, setRooms] = useState(createHotelRooms());
  const [count, setCount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error | info

  const availableCount = rooms.filter(r => !r.isBooked).length;

  const handleBooking = () => {
    const n = Number(count);

    if (n <= 0) {
      setMessage("Please select at least 1 room to proceed.");
      setMessageType("error");
      return;
    }

    if (n > 5) {
      setMessage("You can book a maximum of 5 rooms at a time.");
      setMessageType("error");
      return;
    }

    if (availableCount < n) {
      setMessage(`Only ${availableCount} rooms are currently available.`);
      setMessageType("error");
      return;
    }

    const selectedRooms = bookRooms(rooms, n);

    if (selectedRooms.length === 0) {
      setMessage("Unable to book rooms with current availability.");
      setMessageType("error");
      return;
    }

    const updatedRooms = rooms.map(room =>
      selectedRooms.find(r => r.roomNumber === room.roomNumber)
        ? { ...room, isBooked: true, isNew: true }
        : { ...room, isNew: false }
    );

    setRooms(updatedRooms);
    setMessage(
      `Rooms booked successfully: ${selectedRooms
        .map(r => r.roomNumber)
        .join(", ")}`
    );
    setMessageType("success");
  };

  const handleRandom = () => {
    const updatedRooms = rooms.map(room => ({
      ...room,
      isBooked: Math.random() < 0.3,
      isNew: false,
    }));
    setRooms(updatedRooms);
    setMessage("Random occupancy generated.");
    setMessageType("info");
  };

  const handleReset = () => {
    setRooms(createHotelRooms());
    setCount("");
    setMessage("All bookings have been reset.");
    setMessageType("info");
  };

  const isBookDisabled = !count || Number(count) <= 0 || Number(count) > 5;

  return (
    <div className="app">
      <h1>Hotel Room Reservation System</h1>

      <div className="controls">
        <input
          type="number"
          min="0"
          max="5"
          placeholder="Rooms (1–5)"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
        <button onClick={handleBooking} disabled={isBookDisabled}>
          Book
        </button>
        <button onClick={handleRandom}>Random Occupancy</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      {message && <div className={`message ${messageType}`}>{message}</div>}

      <div className="legend">
        <span className="legend-item available">Available</span>
        <span className="legend-item booked">Booked</span>
        <span className="legend-item new">New</span>
      </div>

      <Hotel rooms={rooms} />
    </div>
  );
}

export default App;

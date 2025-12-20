import React, { useState } from "react";

const EventPopup = ({ selectedDate, setIsPopupOpen, saveEvent }) => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const handleSave = () => {
    if (!title) return;
    saveEvent({
      title,
      location,
      start: selectedDate,
      end: selectedDate,
    });
    setIsPopupOpen(false);
  };

  return (
    <div className="popup">
      <div className="popup-box">
        <h3>Create Event</h3>
        <p><strong>Date:</strong> {selectedDate ? selectedDate.toDateString() : "N/A"}</p>
        <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <input placeholder="Location" value={location} onChange={(e)=>setLocation(e.target.value)} />

        <button className="btn" onClick={handleSave}>Save</button>
        <button className="btn" onClick={() => setIsPopupOpen(false)}>Cancel</button>
      </div>
    </div>
  );
};

export default EventPopup;

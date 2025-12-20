import React, { useState } from "react";

const EventDetailPopup = ({ event, setIsPopupOpen, updateEvent, deleteEvent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(event.title);
  const [location, setLocation] = useState(event.location);

  const save = () => {
    updateEvent({ ...event, title, location });
    setIsPopupOpen(false);
  };

  return (
    <div className="popup">
      <div className="popup-box">
        <h3>{isEditing ? "Edit Event" : "Event Details"}</h3>
        <p><strong>Date:</strong> {new Date(event.start).toDateString()}</p>

        {isEditing ? (
          <>
            <input value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input value={location} onChange={(e)=>setLocation(e.target.value)} />

            <button className="btn" onClick={save}>Save</button>
            <button className="btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <p><strong>Title:</strong> {event.title}</p>
            <p><strong>Location:</strong> {event.location}</p>

            <button className="btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn" onClick={() => { deleteEvent(); setIsPopupOpen(false); }}>Delete</button>
            <button className="btn" onClick={() => setIsPopupOpen(false)}>Close</button>
          </>
        )}
      </div>
    </div>
  );
};

export default EventDetailPopup;

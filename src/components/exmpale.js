import React, { useState } from "react";

// ==================== APP.JS ====================
const App = () => {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleDateClick = (date) => {
    const existingEvent = events.find(
      (event) =>
        new Date(event.start).toDateString() === date.toDateString()
    );

    if (existingEvent) {
      setSelectedEvent(existingEvent);
      setIsEditPopupOpen(true);
    } else {
      setSelectedDate(date);
      setIsPopupOpen(true);
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsEditPopupOpen(true);
  };

  const saveEvent = (event) => {
    setEvents([...events, event]);
  };

  const updatedEvent = (updateEvent) => {
    setEvents(
        events.map((evt) =>
         evt === selectedEvent ? updateEvent  : evt
    )
    )
  }

  const deleteEvent = () => {
    setEvents(events.filter((evt) => evt !== selectedEvent));
  };

  const getFilteredEvents = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (filter === "past") {
      return events.filter((event) => {
        const eventDate = new Date(event.start);
        eventDate.setHours(0, 0, 0, 0);
        return eventDate < today;
      });
    } else if (filter === "upcoming") {
      return events.filter((event) => {
        const eventDate = new Date(event.start);
        eventDate.setHours(0, 0, 0, 0);
        return eventDate >= today;
      });
    }
    return events;
  };

  const filteredEvents = getFilteredEvents();

  return (
    <>
      <div
        style={{
          padding: "20px",
          pointerEvents: isPopupOpen || isEditPopupOpen ? "none" : "auto",
        }}
      >
        <FilterButtons filter={filter} setFilter={setFilter} />
        
        <BigCalendar
          events={filteredEvents}
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      </div>

      {isPopupOpen && (
        <EventPopup
          selectedDate={selectedDate}
          setIsPopupOpen={setIsPopupOpen}
          saveEvent={saveEvent}
        />
      )}

      {isEditPopupOpen && selectedEvent && (
        <EventDetailPopup
          event={selectedEvent}
          setIsPopupOpen={setIsEditPopupOpen}
          updateEvent={updateEvent}
          deleteEvent={deleteEvent}
        />
      )}
    </>
  );
};

// ==================== FILTER BUTTONS COMPONENT ====================
const FilterButtons = ({ filter, setFilter }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <button
        className="btn"
        onClick={() => setFilter("all")}
        style={{
          padding: "10px 20px",
          marginRight: "10px",
          backgroundColor: filter === "all" ? "#007bff" : "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        All
      </button>
      <button
        className="btn"
        onClick={() => setFilter("past")}
        style={{
          padding: "10px 20px",
          marginRight: "10px",
          backgroundColor: filter === "past" ? "#007bff" : "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Past
      </button>
      <button
        className="btn"
        onClick={() => setFilter("upcoming")}
        style={{
          padding: "10px 20px",
          backgroundColor: filter === "upcoming" ? "#007bff" : "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Upcoming
      </button>
    </div>
  );
};

// ==================== BIG CALENDAR COMPONENT ====================
const BigCalendar = ({ events, currentMonth, setCurrentMonth, onDateClick, onEventClick }) => {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate < today;
  };

  const getEventForDate = (date) => {
    return events.find(
      (event) =>
        new Date(event.start).toDateString() === date.toDateString()
    );
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth();

  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "10px",
        padding: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={previousMonth}
          style={{
            padding: "8px 16px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          &lt;
        </button>

        <h2 style={{ margin: 0 }}>
          {monthNames[month]} {year}
        </h2>

        <button
          onClick={nextMonth}
          style={{
            padding: "8px 16px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          &gt;
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "5px",
          marginBottom: "10px",
        }}
      >
        {dayNames.map((day) => (
          <div
            key={day}
            style={{
              textAlign: "center",
              fontWeight: "bold",
              padding: "10px",
            }}
          >
            {day}
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "5px",
        }}
      >
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} style={{ padding: "10px" }} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const date = new Date(year, month, day);
          const event = getEventForDate(date);

          let backgroundColor = "transparent";
          if (event) {
            backgroundColor = isPastDate(date)
              ? "rgb(222, 105, 135)"
              : "rgb(140, 189, 76)";
          }

          return (
            <div
              key={day}
              onClick={() => onDateClick(date)}
              className={event ? "rbc-event" : ""}
              style={{
                padding: "10px",
                minHeight: "60px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                cursor: "pointer",
                backgroundColor: backgroundColor,
                color: event ? "white" : "#333",
              }}
            >
              <div style={{ fontWeight: "bold" }}>{day}</div>
              {event && (
                <div
                  style={{
                    fontSize: "12px",
                    marginTop: "5px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {event.title}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==================== EVENT POPUP COMPONENT ====================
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
    <div
      className="mm-popup"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="mm-popup__box"
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          minWidth: "400px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h3>Create Event</h3>

        <p>
          <strong>Date:</strong>{" "}
          {selectedDate ? selectedDate.toDateString() : ""}
        </p>

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
          autoFocus
        />

        <input
          type="text"
          placeholder="Event Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <div className="mm-popup__box__footer__right-space">
          <button
            className="mm-popup__btn"
            onClick={handleSave}
            style={{
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "14px",
              marginRight: "10px",
            }}
          >
            Save
          </button>
          <button
            className="mm-popup__btn"
            onClick={() => setIsPopupOpen(false)}
            style={{
              padding: "10px 20px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== EVENT DETAIL POPUP COMPONENT ====================
const EventDetailPopup = ({ event, setIsPopupOpen, updateEvent, deleteEvent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(event.title);
  const [location, setLocation] = useState(event.location);

  const handleUpdate = () => {
    if (!title) return;

    updateEvent({
      ...event,
      title,
      location,
    });

    setIsEditing(false);
    setIsPopupOpen(false);
  };

  const handleDelete = () => {
    deleteEvent();
    setIsPopupOpen(false);
  };

  return (
    <div
      className="mm-popup"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="mm-popup__box"
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          minWidth: "400px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h3>{isEditing ? "Edit Event" : "Event Details"}</h3>

        <p>
          <strong>Date:</strong> {new Date(event.start).toDateString()}
        </p>

        {isEditing ? (
          <>
            <input
              type="text"
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
              autoFocus
            />

            <input
              type="text"
              placeholder="Event Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            />
          </>
        ) : (
          <>
            <p>
              <strong>Title:</strong> {event.title}
            </p>
            <p>
              <strong>Location:</strong> {event.location}
            </p>
          </>
        )}

        <div className="mm-popup__box__footer__right-space">
          {isEditing ? (
            <>
              <button
                className="mm-popup__btn"
                onClick={handleUpdate}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                  marginRight: "10px",
                }}
              >
                Save
              </button>
              <button
                className="mm-popup__btn"
                onClick={() => setIsEditing(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="mm-popup__btn mm-popup__btn--info"
                onClick={() => setIsEditing(true)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#17a2b8",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                  marginRight: "10px",
                }}
              >
                Edit
              </button>
              <button
                className="mm-popup__btn mm-popup__btn--danger"
                onClick={handleDelete}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                  marginRight: "10px",
                }}
              >
                Delete
              </button>
              <button
                className="mm-popup__btn"
                onClick={() => setIsPopupOpen(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Close
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
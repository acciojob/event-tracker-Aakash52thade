import React, { useState } from "react";
import BigCalendar from "./components/BigCalendar";
import EventPopup from "./components/EventPopup";
import EventDetailPopup from "./components/EventDetailPopup";
import FilterButtons from "./components/FilterButtons";
import "./styles/App.css"

const App = () => {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null); // <- fixed name
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleDateClick = (date) => {
    const existing = events.find(
      (ev) => new Date(ev.start).toDateString() === date.toDateString()
    );
    if (existing) {
      setSelectedEvent(existing);
      setIsDetailOpen(true);
    } else {
      setSelectedDate(date);
      setIsCreateOpen(true);
    }
  };

  const handleEventClick = (ev) => {
    setSelectedEvent(ev);
    setIsDetailOpen(true);
  };

  const saveEvent = (newEvent) => {
    // assign an id to safely update/delete later
    const eventWithId = { ...newEvent, id: Date.now() };
    setEvents([...events, eventWithId]);
  };

  const updateEvent = (updated) => {
    setEvents(events.map((ev) => (ev.id === updated.id ? updated : ev)));
    // update selectedEvent reference too
    setSelectedEvent(updated);
  };

  const deleteEvent = () => {
    if (!selectedEvent) return;
    setEvents(events.filter((ev) => ev.id !== selectedEvent.id));
    setSelectedEvent(null);
  };

  const filteredEvents = events.filter((ev) => {
    const today = new Date().setHours(0, 0, 0, 0);
    const evDate = new Date(ev.start).setHours(0, 0, 0, 0);

    if (filter === "past") return evDate < today;
    if (filter === "upcoming") return evDate >= today;
    return true;
  });

  return (
    <>
      <div style={{ padding: 20 }}>
        <FilterButtons filter={filter} setFilter={setFilter} />

        <BigCalendar
          events={filteredEvents}
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      </div>

      {isCreateOpen && (
        <EventPopup
          selectedDate={selectedDate}
          saveEvent={saveEvent}
          setIsPopupOpen={setIsCreateOpen}
        />
      )}

      {isDetailOpen && selectedEvent && (
        <EventDetailPopup
          event={selectedEvent}
          updateEvent={updateEvent}
          deleteEvent={deleteEvent}
          setIsPopupOpen={setIsDetailOpen}
        />
      )}
    </>
  );
};

export default App;

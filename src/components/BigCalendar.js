import React from "react";

const BigCalendar = ({
  events,
  currentMonth,
  setCurrentMonth,
  onDateClick,
  onEventClick,
}) => {
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startingDay = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  const getEvent = (date) =>
    events.find((ev) => new Date(ev.start).toDateString() === date.toDateString());

  const isPast = (date) =>
    new Date(date).setHours(0, 0, 0, 0) <
    new Date().setHours(0, 0, 0, 0);

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  return (
    <div className="calendar-box">
      <div className="calendar-header">
        <button className="btn" onClick={prevMonth}>&lt;</button>
        <h2>
          {monthNames[month]} {year}
        </h2>
        <button className="btn" onClick={nextMonth}>&gt;</button>
      </div>

      <div className="calendar-grid">
        {dayNames.map((d) => (
          <div key={d} className="day-head">
            {d}
          </div>
        ))}

        {Array.from({ length: startingDay }).map((_, i) => (
          <div key={i} className="empty" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const ev = getEvent(date);

          const bg = ev
            ? isPast(date)
              ? "rgb(222,105,135)"
              : "rgb(140,189,76)"
            : "transparent";

          return (
            <div
              key={day}
              onClick={() => (ev ? onEventClick(ev) : onDateClick(date))}
              className="day-cell"
              style={{ backgroundColor: bg, color: ev ? "white" : "#333" }}
            >
              <strong>{day}</strong>
              {ev && <div className="event-title">{ev.title}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BigCalendar;

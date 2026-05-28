import React from "react";
import "./CalendarDay.css";

const CalendarDay = ({ day, onClick }) => {
  if (!day || !day.date) return null;

  const dayClassName = `day${day.isToday ? " today" : ""}${
    day.tours?.length > 0 ? " available" : " not-available"
  }`;

  return (
    <div className={dayClassName} onClick={onClick}>
      {day.date.getDate()}
    </div>
  );
};

export default CalendarDay;

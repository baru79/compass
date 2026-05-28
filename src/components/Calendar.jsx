import React from "react";
import CalendarDay from "./CalendarDay";
import EventModal from "./EventModal";
import { getMonthYearString } from "../utils/calendarUtils";
import useCalendar from "../hooks/useCalendar";
import "./Calendar.css";

const Calendar = ({
  availableTourDays,
  handleCloseCalendar,
  handleScheduleTourSuccess,
}) => {
  const {
    currentDate,
    modalData,
    days,
    handlePrevMonth,
    handleNextMonth,
    handleDayClick,
    handleCloseModal,
  } = useCalendar(availableTourDays);

  return (
    <div className="calendar-container">
      <h2 className="calendar-title">Choose a date for a tour</h2>
      <div className="calendar-header">
        <button onClick={handlePrevMonth} className="calendar-nav-button">
          &lt;
        </button>
        <div className="calendar-month-year">
          {getMonthYearString(currentDate)}
        </div>
        <button onClick={handleNextMonth} className="calendar-nav-button">
          &gt;
        </button>
      </div>
      <div className="calendar">
        {days.map((day, index) => (
          <CalendarDay
            key={index}
            day={day}
            onClick={() => handleDayClick(day)}
          />
        ))}
      </div>
      {modalData && (
        <EventModal
          data={modalData}
          onCloseEventModal={handleCloseModal}
          onCloseCalendar={handleCloseCalendar}
          onScheduleTourSuccess={handleScheduleTourSuccess}
        />
      )}
    </div>
  );
};

export default Calendar;

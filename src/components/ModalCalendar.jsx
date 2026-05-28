import React from "react";
import Calendar from "./Calendar";
import CloseIcon from "./icons/CloseIcon";
import "./ModalCalendar.css";

const ModalCalendar = ({
  availableTourDays,
  onClose,
  onScheduleTourSuccess,
}) => {
  return (
    <div className="modal-calendar" onClick={onClose}>
      <div
        className="modal-calendar-container"
        onClick={(e) => e.stopPropagation()}
      >
        <Calendar
          availableTourDays={availableTourDays}
          handleCloseCalendar={onClose}
          handleScheduleTourSuccess={onScheduleTourSuccess}
        />
      </div>
    </div>
  );
};

export default ModalCalendar;

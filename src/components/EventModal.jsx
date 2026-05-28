import React, { useState } from "react";
import CloseIcon from "./icons/CloseIcon";
import Toaster from "./Toaster";
import "./EventModal.css";
import { TOAST_TYPES } from "../utils/constants";

const EventModal = ({
  data,
  onCloseEventModal,
  onCloseCalendar,
  onScheduleTourSuccess,
}) => {
  const initialTourTime = data?.tours?.[0]?.time ?? "";
  const [tourTime, setTourTime] = useState(initialTourTime);

  const handleOnChangeTourTime = (e) => {
    setTourTime(e.target.value);
  };

  const handleScheduleTour = () => {
    onScheduleTourSuccess?.({
      info: `Tour scheduled for ${data.date.toDateString()} at ${tourTime}`,
      type: TOAST_TYPES.SUCCESS,
    });
    onCloseEventModal?.();
    onCloseCalendar?.();
  };

  return (
    <div className="event-modal">
      <div className="overlay" onClick={onCloseEventModal}></div>
      <div className="event-modal-content">
        <button
          className="event-modal-close"
          aria-label="Close"
          onClick={onCloseEventModal}
        >
          <CloseIcon />
        </button>
        <p className="event-modal-title">Request a tour</p>
        <div className="tour-date">
          <label>Date:</label>
          <p>{data.date.toDateString()}</p>
        </div>
        <div className="tour-times">
          <label>Pick a time</label>
          <select value={tourTime} onChange={handleOnChangeTourTime}>
            {(data.tours || []).map((tour, idx) => (
              <option key={tour?.time ?? idx} value={tour?.time ?? idx}>
                {tour?.time ?? `Time ${idx + 1}`}
              </option>
            ))}
          </select>
        </div>
        <div className="modal-actions">
          <button onClick={handleScheduleTour}>Schedule a tour</button>
        </div>
      </div>
    </div>
  );
};

export default EventModal;

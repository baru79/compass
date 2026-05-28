import { useMemo, useState } from "react";
import { generateCalendarDays } from "../utils/calendarUtils";

export default function useCalendar(availableTourDays) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalData, setModalData] = useState(null);

  const handlePrevMonth = () => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const handleDayClick = (dayData) => {
    if (dayData?.tours?.length > 0) {
      setModalData(dayData);
    }
  };

  const handleCloseModal = () => {
    setModalData(null);
  };

  const days = useMemo(
    () => generateCalendarDays(currentDate, availableTourDays),
    [currentDate, availableTourDays],
  );

  return {
    currentDate,
    modalData,
    days,
    handlePrevMonth,
    handleNextMonth,
    handleDayClick,
    handleCloseModal,
  };
}

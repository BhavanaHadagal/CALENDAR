import React, { useContext } from "react";
import plus from "../assets/plus.svg";
import { CalendarContext } from "../context/CalendarContext";

const CreateEventBtn = () => {
  const { setShowEvent } = useContext(CalendarContext);
  
  return (
    <button
      onClick={() => setShowEvent(true)}
      className="border rounded-full flex items-center p-2 shadow-md hover:shadow-2xl"
    >
      <img src={plus} alt="createEvent" className="h-7 w-7" />
      <span className="pr-7 pl-3"> Create</span>
    </button>
  );
};

export default CreateEventBtn;

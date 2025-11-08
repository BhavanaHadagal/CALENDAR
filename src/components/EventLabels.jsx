import React, { useContext } from "react";
import { CalendarContext } from "../context/CalendarContext";

const EventLabels = () => {
  const { eventLabels, updateEventLabel } = useContext(CalendarContext);
  
  return (
    <>
      <p className="text-gray-600 font-bold mt-10">Label</p>
      {eventLabels.map(({ label: lbl, checked }, idx) => (
        <label key={idx} className="items-center mt-3 block">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => updateEventLabel({ label: lbl, checked: !checked })}
            className={`form-checkbox h-5 w-5 text-${lbl}-400 rounded focus:ring-0 cursor-pointer`}
          />
          <span className="ml-2 text-gray-700 capitalize">{lbl}</span>
        </label>
      ))}
    </>
  );
};

export default EventLabels;

import React, { useContext } from "react";
import logo from "../assets/logo.png";
import { CalendarContext } from "../context/CalendarContext";
import dayjs from "dayjs";

const Header = () => {
  const { monthIdx, setMonthIdx } = useContext(CalendarContext);

  const handlePreviousMonth = () => {
    setMonthIdx(monthIdx - 1);
  };
  
  const handleNextMonth = () => {
    setMonthIdx(monthIdx + 1);
  };

  const resetMonth = () => {
    setMonthIdx(
      monthIdx === dayjs().month() ? monthIdx + Math.random() : dayjs().month()
    );
  };

  return (
    <header className="px-4 py-2 flex items-center">
      <img src={logo} alt="calender" className="mr-2 w-12 h-12 " />
      <h1 className="mr-10 text-xl text-gray-500 fond-bold"> Calendar</h1>
      <button
        onClick={resetMonth}
        className="border rounded-full px-5 py-2 mr-5 shadow-md"
      >
        Today
      </button>
      <button onClick={handlePreviousMonth}>
        <span className="material-icons-outlined cursor-pointer text-gray-600 mx-1 my-2">
          chevron_left
        </span>
      </button>
      <button onClick={handleNextMonth}>
        <span className="material-icons-outlined cursor-pointer text-gray-600 mx-1 my-2">
          chevron_right
        </span>
      </button>
      <h2 className="text-xl text-gray-600 font-bold ml-4">
        {dayjs(new Date(dayjs().year(), monthIdx)).format("MMMM YYYY")}
      </h2>
    </header>
  );
};

export default Header;

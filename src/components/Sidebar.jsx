import React from "react";
import CreateEventBtn from "./CreateEventBtn";
import Calendar from "./Calendar";
import EventLabels from "./EventLabels";

const Sidebar = () => {
  return (
    <aside className="border w-64 p-5">
      <CreateEventBtn />
      <Calendar />
      <EventLabels />
    </aside>
  );
};

export default Sidebar;

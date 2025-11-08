import React from "react";
import CreateEventBtn from "./CreateEventBtn";
import Calender from "./Calender";
import EventLabels from "./EventLabels";

const Sidebar = () => {
  return (
    <aside className="border w-64 p-5">
      <CreateEventBtn />
      <Calender />
      <EventLabels />
    </aside>
  );
};

export default Sidebar;

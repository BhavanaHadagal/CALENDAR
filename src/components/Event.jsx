import React, { useContext, useState } from "react";
import { CalendarContext } from "../context/CalendarContext";

const labels = ["indigo", "gray", "green", "blue", "red", "purple"];

const Event = () => {
  const { daySelected, setShowEvent, dispatchEvent, selectedEvent } =
    useContext(CalendarContext);
  const [title, setTitle] = useState(selectedEvent ? selectedEvent.title : "");
  const [description, setDescription] = useState(
    selectedEvent ? selectedEvent.description : ""
  );
  const [selectedLabel, setSelectedLabel] = useState(
    selectedEvent ? labels.find((l) => l === selectedEvent.label) : labels[0]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const calendarEvent = {
      title,
      description,
      label: selectedLabel,
      day: daySelected.valueOf(),
      id: selectedEvent ? selectedEvent.id : Date.now(),
    };
    if (selectedEvent) {
      dispatchEvent({ type: "update", payload: calendarEvent });
    } else {
      dispatchEvent({ type: "push", payload: calendarEvent });
    }
    setShowEvent(false);
  };
  
  return (
    <div className="h-screen flex justify-center items-center w-full left-0 top-0 fixed">
      <form className="bg-white rounded-lg w-1/4 shadow-2xl">
        <header className="flex justify-between items-center bg-gray-200 py-2 px-4">
          <span className="material-icons-outlined text-gray-500">
            drag_handle
          </span>
          <div>
            {selectedEvent && (
              <span
                onClick={() => {
                  dispatchEvent({ type: "delete", payload: selectedEvent });
                  setShowEvent(false);
                }}
                className="material-icons-outlined cursor-pointer text-gray-500"
              >
                delete
              </span>
            )}
            <button onClick={() => setShowEvent(false)}>
              <span className="material-icons-outlined text-gray-500">
                close
              </span>
            </button>
          </div>
        </header>
        <div className="p-3">
          <div className="grid grid-cols-1/5 items-end gap-y-7">
            <div></div>
            <input
              type="text"
              name="title"
              placeholder="Add title"
              value={title}
              required
              className="text-gray-800 font-semibold text-xl pt-3 pb-2 border-0 w-full border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600"
              onChange={(e) => setTitle(e.target.value)}
            />
            <span className="material-icons-outlined text-gray-500">
              {" "}
              schedule
            </span>
            <p>{daySelected.format("dddd, MMMM DD")}</p>
            <span className="material-icons-outlined text-gray-500">
              segment
            </span>
            <input
              type="text"
              name="description"
              placeholder="Add a description"
              value={description}
              required
              className="text-gray-800 pt-3 pb-2 border-0 w-full border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600"
              onChange={(e) => setDescription(e.target.value)}
            />
            <span className="material-icons-outlined text-gray-500">
              bookmark_border
            </span>
            <div className="flex gap-x-2">
              {labels.map((label, i) => (
                <span
                  key={i}
                  onClick={() => setSelectedLabel(label)}
                  className={`bg-${label}-500 flex items-center justify-center h-6 w-6 rounded-full cursor-pointer`}
                >
                  {selectedLabel === label && (
                    <span className="material-icons-outlined text-white text-sm">
                      check
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
        <footer className="p-3 border-t mt-5 flex justify-end">
          <button
            type="submit"
            onClick={handleSubmit}
            className="py-2 px-6 rounded bg-blue-500 hover:bg-blue-800 text-white"
          >
            Save
          </button>
        </footer>
      </form>
    </div>
  );
};

export default Event;

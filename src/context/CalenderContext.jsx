import { createContext, useEffect, useReducer, useState, useMemo } from "react";
import dayjs from "dayjs";


export const CalenderContext = createContext();

const savedEventsReducer = (state, {type, payload}) => {
    switch (type) {
        case "push":
            return [...state, payload];
        case "update":
            return state.map(evt => evt.id === payload.id ? payload : evt);
        case "delete":
            return state.filter(evt => evt.id !== payload.id);
        default:
            throw new Error();
    }
}

const initEvents = () => {
  const storageEvents = localStorage.getItem("savedEvents");
  const parsedEvents = storageEvents ? JSON.parse(storageEvents) : [];
  return parsedEvents;
}

const CalenderContextProvider = (props) => {
    const [monthIdx, setMonthIdx] = useState(dayjs().month());
    const [calenderMonth, setCalenderMonth] = useState(null);
    const [daySelected, setDaySelected] = useState(dayjs());
    const [showEvent, setShowEvent] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [eventLabels, setEventLabels] = useState([])
    
    const [savedEvents, dispatchEvent] = useReducer(savedEventsReducer, [], initEvents);

    const filteredEvents = useMemo(() => {
    return savedEvents.filter((e) =>
      eventLabels.filter((lbl) => lbl.checked).map((lbl) => lbl.label).includes(e.label));
  }, [savedEvents, eventLabels]);

    useEffect(() => {
        if(calenderMonth !== null){
            setMonthIdx(calenderMonth)
        }
    },[calenderMonth])

    useEffect(() => {
        if(!showEvent){
            setSelectedEvent(null);
        }
    }, [showEvent])

    useEffect(() => {
    localStorage.setItem("savedEvents", JSON.stringify(savedEvents));
    }, [savedEvents]);

    useEffect(() => {
    setEventLabels((prevlbs) => {
        return [...new Set(savedEvents.map(e => e.label))].map(label => {
            const currentlbl = prevlbs.find(lbl => lbl.label === label)
            return {
                label,
                checked: currentlbl ? currentlbl.checked : true,
            }
        })
    })
    }, [savedEvents]);

    const updateEventLabel = (label) => {
         setEventLabels(
       eventLabels.map((lbl) => (lbl.label === label.label ? label : lbl))
     );
    }

    const value = {
        monthIdx, setMonthIdx,calenderMonth, setCalenderMonth,
        daySelected,
        setDaySelected,
        showEvent, 
        setShowEvent,
        dispatchEvent,
        savedEvents,
        selectedEvent,
        setSelectedEvent,
        eventLabels,
        setEventLabels,
        updateEventLabel,
        filteredEvents
    }
    return (
        <CalenderContext.Provider value = {value}>
            {props.children}
        </CalenderContext.Provider>
    )
}

export default CalenderContextProvider
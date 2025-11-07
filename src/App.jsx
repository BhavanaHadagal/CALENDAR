import { getMonth } from './utils.js'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import MonthGrid from './components/MonthGrid.jsx'
import { useState, useContext, useEffect } from 'react'
import "./App.css";
import { CalenderContext } from './context/CalenderContext.jsx'
import Event from './components/Event.jsx'

const App = () => {
  const [currentMonth, setCurrentMonth] = useState(getMonth());
  const { monthIdx, showEvent } = useContext(CalenderContext)

  useEffect(() => {
   setCurrentMonth(getMonth(monthIdx))  
  }, [monthIdx])

  return (
    <>
      {showEvent && <Event />}
      <div className="h-screen flex flex-col">
          <Header />
          <div className='flex flex-1'>
            <Sidebar />
            <MonthGrid month={currentMonth} />
          </div>
      </div>
    </>
  )
}

export default App
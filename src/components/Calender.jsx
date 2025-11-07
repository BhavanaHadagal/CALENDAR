import React, { useContext, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { getMonth } from '../utils'
import { CalenderContext } from '../context/CalenderContext'

const Calender = () => {
    const {monthIdx, setCalenderMonth, daySelected, setDaySelected} = useContext(CalenderContext)
    const [currentMonthIndex, setCurrentMonthIndex] = useState(dayjs().month())
    const [currentMonth, setCurrentMonth] = useState(getMonth())

    useEffect(()=>{
       setCurrentMonth(getMonth(currentMonthIndex))
    },[currentMonthIndex])
    
    useEffect(() => {
       setCurrentMonthIndex(monthIdx)
    }, [monthIdx])

    const handlePreviousMonth = () => {
        setCurrentMonthIndex(currentMonthIndex - 1)
      }
    const handleNextMonth = () => {
        setCurrentMonthIndex(currentMonthIndex + 1)
      }
    const getDay = (day) => {
      const format = "DD-MM-YY";
      const nowDay = dayjs().format(format);
      const currentDay = day.format(format);
      const selectDay = daySelected && daySelected.format(format)
      if (nowDay === currentDay) {
        return "rounded-full text-white bg-blue-500 ";
      }
      else if (currentDay === selectDay){
         return "text-blue-800 font-bold bg-blue-100 rounded-full"
      }else {
        return "";
      }
    }
  return (
    <div className='mt-8'>
        <header className='flex justify-between'>
           <p className='font-bold text-gray-600'>
             {dayjs(new Date(dayjs().year(), currentMonthIndex)).format('MMMM YYYY')}
           </p>
           <div>
            <button onClick={handlePreviousMonth}>
            <span className="material-icons-outlined cursor-pointer text-gray-600 mx-2">
              chevron_left
            </span>
          </button>
          <button onClick={handleNextMonth}>
            <span className="material-icons-outlined cursor-pointer text-gray-600 mx-2">
              chevron_right
            </span>
          </button>
           </div>
        </header>
        <div className='grid grid-rows-6 grid-cols-7'>
            {currentMonth[0].map((day, i) => (
                <span key={i} className='py-1 text-sm text-center'>
                    {day.format('dd').charAt(0)}
                </span>
            ))}
            {currentMonth.map((row, i) => (
                <React.Fragment key={i}>
                   {row.map((day, index) => (
                     <button onClick={() => {
                       setCalenderMonth(currentMonthIndex)
                       setDaySelected(day)
                     }} key={index} className={`w-full py-1 ${getDay(day)}`}>
                        <span className='text-sm'>{day.format('D')}</span>
                     </button>
                   ))}
                </React.Fragment>
            ))}
        </div>
    </div>

  )
}

export default Calender
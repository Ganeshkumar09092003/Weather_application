import React from 'react'
import CardLayout from './ui/CardLayout'

import moment from 'moment'
import { weatherCodesMapping } from '../util'

const SevenDayForecast = ({dailyForecast}) => {
  return (
    <CardLayout className={`seven-day-forecast-card-layout`} 
    ><p className="label-18">7 DAY FORECAST</p>
    {Object.keys(dailyForecast)?.length > 0 && 
    Object.keys(dailyForecast).map((day,dayInx) =>{
        return (
            <DayForecastCard key={dayInx}
            dayData={dailyForecast[day]}
            day={day}
            lastday = {dayInx ===6 ? true : false}
            />
        )
    })}
    </CardLayout>
  )
}

function DayForecastCard({dayData,day, lastDay}){
    return <div className={`flex items-center single-day justify-between ${lastDay ? border-0 : ""}`}>
        <p style={{width:"27px"}}>{moment(day).format("dddd")}</p>
        <img src={weatherCodesMapping[dayData.weather_code].img} alt="" width={48} height={48}/>
        <div style={{width: "62%", marginLeft: "12px"}} className='flex items-center justify-between'>
            <p className="capitalize">{dayData.weatherCondition}</p>
            <p>{Math.floor(dayData.temperature_2m_min)} - {Math.floor(dayData.temperature_2m_max)} ℃</p>
        </div>
    </div>
}

export default SevenDayForecast
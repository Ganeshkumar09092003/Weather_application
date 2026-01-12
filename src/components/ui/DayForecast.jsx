import React from 'react'
import CardLayout from './CardLayout.jsx'
import { weatherCodesMapping } from '../../util.js'
import moment from 'moment'

const DayForecast = ({ date, weatherData }) => {
  if (!weatherData) return null;

  return (
    <CardLayout>
      <div className="day-forecast-container ">
        <p className='label-18'>
          {moment(date).format('ddd')}
        </p>
        <p className='text-blue'>
          {moment(date).format('MMM DD')}
        </p>
        <img 
          src={weatherCodesMapping[weatherData.weather_code]?.img} 
          alt={weatherData.weatherCondition} 
          width={48} 
          height={48}
        />
        <p className="label-18 text-capitalize">
          {weatherData.weatherCondition}
        </p>
        <p className="temp-range">
          {Math.floor(weatherData.temperature_2m_min)}°C - {Math.floor(weatherData.temperature_2m_max)}°C
        </p>
      </div>
    </CardLayout>
  )
}

export default DayForecast
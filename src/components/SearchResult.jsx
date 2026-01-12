import React from 'react'
import CardLayout from './ui/CardLayout.jsx'
import TempGraph from './TempGraph.jsx'
import { weatherCodesMapping } from '../util.js'
import Location from '../assets/images/location.svg'
import moment from 'moment'
import Temperature from "../assets/images/temperature.svg"
import Eye from "../assets/images/eye.svg"
import ThermoMini from "../assets/images/temperature-mini.svg"
import Water from "../assets/images/water.svg"
import Windy from "../assets/images/windy.svg"
import HourlyForeCast from './HourlyForeCast.jsx'
import UnitMetrixComponent from './UnitMetrixComponent.jsx'
import SevenDayForecast from './SevenDayForecast.jsx'
const SearchResult = ({ currentWeatherData, dailyForecast, forecastLocation, hourlyForeCast }) => {
  console.log(hourlyForeCast);
  console.log(dailyForecast);
  
  

  if (!currentWeatherData || !currentWeatherData.length) return null;

  const weather = currentWeatherData[0].value;
  const date = currentWeatherData[0].date;

  return (
    <div className='search-result-container-div'>
      <p className='forecast-title text-capitalize'>
        {weather.weatherCondition}
      </p>

      <CardLayout>
        <div className="flex items-center justify-between">
          <div>
              <img src={weatherCodesMapping[weather.weather_code].img} alt="Weather Img" width={48} height={48} />

            <div className="flex items-center">
              <img src={Location} alt="map mark" />
              <p className='label-18' style={{ paddingLeft: "8px" }}>
                {forecastLocation?.label || 'Unknown Location'}
              </p>
            </div>

            <p className='text-blue'>
              Today {moment(date).format("MMM DD")}
            </p>
          </div>

          
              <div className='temp-container' style={{ width: "auto", marginTop: "40px" }}>
                <img src={Temperature} className='thermomter-img' alt="Temperature" />

                <div style={{ display: "flex", alignItems: "flex-start" }}>
                  <p style={{ fontSize: "144px", lineHeight: "1" }}>
                    {Math.floor(weather.apparent_temperature)}
                  </p>
                  <p style={{ fontSize: "24px", paddingTop: "15px" }}>°C</p>
                </div>
              </div>
          

          
            <div style={{ marginLeft: "40px" }}>
              <div style={{ display: "flex", alignItems: "center", columnGap: "16px", marginBottom: "16px" }}>
                <div className='weather-info-subtile'>
                  <div className='flex'>
                    <img src={Eye} alt="" />
                    <p className="weather-params-label">Visibility</p>
                  </div>
                  <p>{(weather.visibility / 1000).toFixed(1)} km</p>
                </div>
                <p>|</p>
                <div className='weather-info-subtile'>
                  <div className='flex'>
                    <img src={ThermoMini} alt="" />
                    <p className="weather-params-label">Feels Like</p>
                  </div>
                  <p>{Math.floor(weather.apparent_temperature)}°C</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", columnGap: "16px" }}>
                <div className='weather-info-subtile'>
                  <div className='flex'>
                    <img src={Water} alt="" />
                    <p className="weather-params-label">Humidity</p>
                  </div>
                  <p>{Math.floor(weather.relative_humidity_2m)}%</p>
                </div>
                <p>|</p>
                <div className='weather-info-subtile'>
                  <div className='flex'>
                    <img src={Windy} alt="" />
                    <p className="weather-params-label">Wind</p>
                  </div>
                  <p>{weather.wind_speed_10m.toFixed(0)} km/h</p>
                </div>
              </div>
          </div> 
        </div> 
      </CardLayout>

      <div className='flex justify-between' style={{marginTop:"24px"}}>
        <HourlyForeCast hourlyData={hourlyForeCast} />
    </div>
    <div className='flex items-center' style={{columnGap: "20px"}}>
      <div className='current-time-metrix'>
        <CardLayout className="unit-metrix">
          <div className='unit-metrix-container' style={{marginTop: "0px"}}>
            <UnitMetrixComponent label="Temperature" value={Math.floor(weather.apparent_temperature)} unit="℃" />
            <UnitMetrixComponent label="Wind" value={Math.floor(weather.wind_speed_10m)} unit="km/hr" />
          </div>
          <div className='unit-metrix-container' >
            <UnitMetrixComponent label="humidity" value={Math.floor(weather.relative_humidity_2m)} unit="%" />
            <UnitMetrixComponent label="Visibility" value={Math.floor(weather.visibility) / 1000} unit="km" />
          </div>
          <div className='unit-metrix-container' >
            <UnitMetrixComponent label="feels Like" value={Math.floor(weather.apparent_temperature)} unit="℃" />
            <UnitMetrixComponent label="Chance of Rain" value={Math.floor(weather.precipitation_probability)} unit="mm" />
          </div>
          <div className='unit-metrix-container' >
            <UnitMetrixComponent label="feels Like" value={Math.floor(weather.cloud_cover)} unit="%" />
            <UnitMetrixComponent label="Chance of Rain" value={Math.floor(weather.surface_pressure )} unit="hPa" />
          </div>
          
        </CardLayout>
    </div>
    <SevenDayForecast dailyForecast = {dailyForecast}/>

    </div>
    <TempGraph hourlyData = {hourlyForeCast}/>
    </div>
  )
}

export default SearchResult
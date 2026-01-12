import React, { useEffect, useState } from 'react'
import CardLayout from './ui/CardLayout.jsx'
import Temperature from "../assets/images/temperature.svg"
import Eye from "../assets/images/eye.svg"
import ThermoMini from "../assets/images/temperature-mini.svg"
import Water from "../assets/images/water.svg"
import Windy from "../assets/images/windy.svg"
import Cloud from "../assets/images/cloud.svg"
import Search from "../assets/images/search.svg"
import { weatherCodesMapping } from '../util.js'
import moment from "moment"

const DefaultScreen = ({ currentWeatherData, forecastLocation , onClickHandler}) => {


    const [searchCityText, setSearchCityText] = useState("");
    const [suggestions,setSuggestions] = useState("");

    const fetchSuggestions = async function(label){
        const response = await fetch(`https://nominatim.openstreetmap.org/search.php?q=${label}&format=json&addressdetails=1`);
        const datas = await response.json();
        const tempSuggestions = datas.map(data => ({
            label: `${data.name}, ${data?.address?.state}, ${data?.address?.country}`,
            lat: data.lat,
            lon: data.lon
        }));
        setSuggestions(tempSuggestions);  
    }
    useEffect(() =>{
        const timer = setTimeout(() =>{
            fetchSuggestions(searchCityText)
        },300)

        return () => clearTimeout(timer)
    },[searchCityText])
  if (!currentWeatherData || !currentWeatherData.value) {
    return null;
  }

  return (
    <div className="home-main-div">
      <div className="default-home-container">
        <CardLayout>
          <>
            <div className="default-card-city">
              <img 
                src={weatherCodesMapping[currentWeatherData.value.weather_code]?.img} 
                alt="Weather Icon" 
              />
              <div>
                <p className="city-name">{forecastLocation.label}</p>
                <p className="date-today">{moment().format("dddd DD/MM/YYYY")}</p>
              </div>
            </div>
            
            <div className="temp-container">
              <img src={Temperature} alt="Thermometer-img" />
              <div>
                <p style={{ fontSize: "144px" }}>
                  {Math.floor(currentWeatherData.value.temperature_2m)}
                </p>
                <p className="text-capitalize">
                  {currentWeatherData.value.weatherCondition}
                </p>
              </div>
              <p style={{ fontSize: "24px", alignSelf: "start", paddingTop: "45px" }}>°C</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", marginTop: "60px", width: "100%", columnGap: "16px" }}>
              <div className="weather-info-subtile">
                <div className="flex">
                  <img src={Eye} alt="" />
                  <p className="weather-params-label">Visibility</p>
                </div>
                <p>{(currentWeatherData.value.visibility / 1000).toFixed(0)} km</p>
              </div>
              <p>|</p>
              <div className="weather-info-subtile">
                <div className='flex'>
                  <img src={ThermoMini} alt="" />
                  <p className="weather-params-label">Feels Like</p>
                </div>
                <p>{Math.floor(currentWeatherData.value.apparent_temperature)}°C</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", marginTop: "24px", width: "100%", columnGap: "16px" }}>
              <div className="weather-info-subtile">
                <div className="flex">
                  <img src={Water} alt="" />
                  <p className="weather-params-label">Humidity</p>
                </div>
                <p>{Math.floor(currentWeatherData.value.relative_humidity_2m)}%</p>
              </div>
              <p>|</p>
              <div className="weather-info-subtile">
                <div className='flex'>
                  <img src={Windy} alt="" />
                  <p className="weather-params-label">Wind</p>
                </div>
                <p>{currentWeatherData.value.wind_speed_10m.toFixed(0)} km/h</p>
              </div>
            </div>
          </>
        </CardLayout>

        <CardLayout>
          <div className="search-card">
            <div className="flex justify-center">
              <img src={Cloud} alt="Cloud" />
            </div>
            <div className="search-city-container city-results">
              <img src={Search} alt="Search Icon" className="search-icon" />
              <input type="text" placeholder="Search City" className="city-input" value={searchCityText} onChange={(e) => setSearchCityText(e.target.value)}/>
            </div>
            
            <div className="search-city-suggestions">
              <div className="suggested-label">{
              suggestions?.length > 0 && suggestions.map((suggestionItem,suggestionIndex) =>
                suggestionIndex < 4 ? (
                  <p className='suggested-label' key={suggestionIndex} onClick={()=> onClickHandler(suggestionItem)}>
                    {suggestionItem.label}</p>
                ) : null
              )}
              </div>
            </div>
          </div>
        </CardLayout>
      </div>
    </div>
  )
}

export default DefaultScreen
import React, { useEffect, useState } from 'react'
import { fetchWeatherApi } from 'openmeteo';
import Header from './components/Header.jsx'
import DefaultScreen from './components/DefaultScreen.jsx'
import { weatherCodesMapping } from './util.js'
import SearchResult from './components/SearchResult.jsx'

const App = () => {
  const [dailyForeCast, setDailyForecast] = useState(null);
  const [hourlyForeCast, setHourlyForecast] = useState(null);
  const [dataLoding, setDataLoding] = useState(false);
  const [forecastLocation, setForecastLocation] = useState({
    label: "London",
    lat: 51.5085,
    lon: -0.1257,
  })
  const [showResultScreen, setShowResultScreen] = useState(false);



  const filterAndFlagClosestTime = function(data) {
    const currentDate = new Date();
    const entries = Object.entries(data);

    const todayData = entries.filter(([dataString]) => {
      const date = new Date(dataString);
      return (
        date.getDate() === currentDate.getDate() &&
        date.getMonth() === currentDate.getMonth() &&
        date.getFullYear() === currentDate.getFullYear()
      )
    });

    let closestTimeDiff = Math.abs(currentDate - new Date(todayData[0][0]));
    let closestTimeDiffIndex = 0;
    
    todayData.forEach(([dateString], index) => {
      const timeDiff = Math.abs(currentDate - new Date(dateString));
      if (timeDiff < closestTimeDiff) {
        closestTimeDiff = timeDiff;
        closestTimeDiffIndex = index;
      }
    });
    
    const result = todayData.map(([dateString, value], index) => ({
      date: dateString,
      value,
      isClosest: index === closestTimeDiffIndex,
    }))
    return result;
  }

  function processData(hourly, daily) {

    function convertTimeToObjectArray(times, values) {
      if (!times || !values || !values.weather_code) {
        return {}
      }
      const obj = {};
      times.forEach((time, index) => {
        if (!time) return;
        const weatherProperties = {};
        Object.keys(values).forEach((property) => {
          if (values[property] && values[property][index] !== undefined) {
            weatherProperties[property] = values[property][index];
          }
        });
        const weather_code = values.weather_code[index];
        const weatherCondition = weatherCodesMapping[weather_code]?.label;
        obj[time] = { ...weatherProperties, weatherCondition }
      });
      return obj;
    }
    
    const dailyData = convertTimeToObjectArray(daily.time, {
      weather_code: daily.weather_code,
      temperature_2m_max: daily.temperature_2m_max,
      temperature_2m_min: daily.temperature_2m_min,
      apparent_temperature_max: daily.apparent_temperature_max,
      apparent_temperature_min: daily.apparent_temperature_min,
      uv_index_max: daily.uv_index_max,
      precipitation_sum: daily.precipitation_sum,
      wind_speed_10m_max: daily.wind_speed_10m_max,
      wind_direction_10m_dominant: daily.wind_direction_10m_dominant,
    });

    const hourlyFormated = convertTimeToObjectArray(hourly.time, {
      temperature_2m: hourly.temperature_2m,
      weather_code: hourly.weather_code,
      precipitation_probability: hourly.precipitation_probability,
      visibility: hourly.visibility,
      apparent_temperature: hourly.apparent_temperature,
      wind_direction_10m: hourly.wind_direction_10m,
      relative_humidity_2m: hourly.relative_humidity_2m,
      wind_speed_10m: hourly.wind_speed_10m,
      surface_pressure: hourly.surface_pressure,
      cloud_cover: hourly.cloud_cover,

    });
    const hourlyData = filterAndFlagClosestTime(hourlyFormated);
    return { hourlyData, dailyData };
  }

  const fetchWeather = async(lat, lon, switchToResultScreen) => {
    const params = {
      latitude: lat ?? 51.5085,
      longitude: lon ?? -0.1257,
      hourly: [
        "temperature_2m", "apparent_temperature", "precipitation_probability", "relative_humidity_2m", "weather_code", "visibility", "wind_speed_10m", "wind_direction_10m","surface_pressure", "cloud_cover"
      ],
      daily: [
        "weather_code", "temperature_2m_max", "temperature_2m_min", "apparent_temperature_max", "apparent_temperature_min", "uv_index_max", "precipitation_sum", "wind_speed_10m_max", "wind_direction_10m_dominant",
      ],
      timezone: "auto"
    }
    
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, params);

    const range = (start, stop, step) =>
      Array.from({ length: (stop - start) / step }, (_, i) => start + i * step);
    
    const response = responses[0];
    const utcOffsetSeconds = response.utcOffsetSeconds();

    const hourly = response.hourly();
    const daily = response.daily();
    
    const weatherData = {
      hourly: {
        time: range(Number(hourly.time()), Number(hourly.timeEnd()), hourly.interval()).map(
          (t) => new Date((t + utcOffsetSeconds) * 1000)
        ),
        temperature_2m: hourly.variables(0).valuesArray(),
		apparent_temperature: hourly.variables(1).valuesArray(),
		precipitation_probability: hourly.variables(2).valuesArray(),
		relative_humidity_2m: hourly.variables(3).valuesArray(),
		weather_code: hourly.variables(4).valuesArray(),
		visibility: hourly.variables(5).valuesArray(),
		wind_speed_10m: hourly.variables(6).valuesArray(),
		wind_direction_10m: hourly.variables(7).valuesArray(),
          surface_pressure: hourly.variables(8).valuesArray(),
cloud_cover: hourly.variables(9).valuesArray(),

  

      },
      daily: {
        time: range(Number(daily.time()), Number(daily.timeEnd()), daily.interval()).map(
          (t) => new Date((t + utcOffsetSeconds) * 1000)
        ),
        weather_code: daily.variables(0).valuesArray(),
        temperature_2m_max: daily.variables(1).valuesArray(),
        temperature_2m_min: daily.variables(2).valuesArray(),
        apparent_temperature_max: daily.variables(3).valuesArray(),
        apparent_temperature_min: daily.variables(4).valuesArray(),
        uv_index_max: daily.variables(5).valuesArray(),
        precipitation_sum: daily.variables(6).valuesArray(),
        wind_speed_10m_max: daily.variables(7).valuesArray(),
        wind_direction_10m_dominant: daily.variables(8).valuesArray(),
      }
    }
    
    const { hourlyData, dailyData } = processData(weatherData.hourly, weatherData.daily);
    setDailyForecast(dailyData);
    setHourlyForecast(hourlyData);
    setDataLoding(false);
    if(switchToResultScreen){
      setShowResultScreen(true)
    }
  }

  useEffect(() => {
      try {
        setDataLoding(true);
         if("geolocation" in navigator){
      navigator.geolocation.getCurrentPosition((position) => {
        const {latitude, longitude} = position.coords;
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&zoom=18&format=jsonv2`).then(response => response.json()).then((location) => {
          console.log();
          
          setForecastLocation({
            label: `${location.address.city ?? location.address.village ?? location.address.suburb }, ${location.address.state}, ${location.address.country}`,
             lat: location.lat,
            lon: location.lon,
          })
          fetchWeather(location.lat, location.lon);
        })
        
      })
    }
    else{
       fetchWeather();
    }
        
      } catch(error) {
        console.error(error.message);
      } finally {
        setDataLoding(false);
      }
    }

  , []);


  const clickHandler = (searchItem) => {
    setDataLoding(true);
   
    setForecastLocation({
      label: searchItem.label,
      lat: searchItem.lat,
      lon: searchItem.lon,
    })
    fetchWeather(searchItem.lat, searchItem.lon, true);
  }


  return (
    <div className="app">
      <Header />
      {!dataLoding && hourlyForeCast && !showResultScreen && (
        <DefaultScreen 
          currentWeatherData={hourlyForeCast.find((hour) => hour.isClosest)} 
          forecastLocation={forecastLocation} 
          onClickHandler={clickHandler}
        />
      )}
      
      {showResultScreen && !dataLoding && (
        <SearchResult 
          currentWeatherData={hourlyForeCast?.length ? hourlyForeCast.filter((hour) => hour.isClosest) : []}
          dailyForecast={dailyForeCast}
          forecastLocation={forecastLocation}
          hourlyForeCast = {hourlyForeCast}
        />
      )}
      <p className="copyright-text">&copy; 2025 WSA. All rights reserved.</p>
    </div>
  )
}

export default App
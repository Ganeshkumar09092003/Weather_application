import React from 'react'
import { weatherCodesMapping } from '../util.js'
import ArrowLeft from "../assets/images/arrow-left.svg";
import ArrowRight from "../assets/images/arrow-right.svg"
import ArrowStraight from "../assets/images/arrow-straight.svg"
import VarticalLine from "../assets/images/vartical-line.svg"
import moment from 'moment'


const HourComp = ({currentTime, data}) => {
  const windDirection = Math.floor(data?.value?.wind_direction_10m || 0);
  const weatherCode = data?.value?.weather_code; 
  const weatherInfo = weatherCodesMapping[weatherCode];
  
  const getWindArrow = () => {
    if (windDirection >= 0 && windDirection < 90) return ArrowRight;
    if (windDirection > 90 && windDirection < 270) return ArrowLeft;
    if (windDirection > 270 && windDirection <= 360) return ArrowRight;
    return ArrowStraight;
  };

  return (
    <>
    <div className={`hour-comp-main-div ${currentTime ? "time-highlight" : ""}`}>
        <p className="label-18">
            {currentTime ? "Now" :  moment(data.date).format("HH:mm")}
        </p>
        <img src={weatherInfo.img} width={48} height={48} alt="Weather icon"/>
        <p className='label-18'>{Math.floor(data?.value?.temperature_2m)}℃</p>
        <img src={getWindArrow()} alt="Wind direction" />
        <p className="label-18">{Math.floor(data?.value?.wind_speed_10m)} km/hr</p>
    </div>
    <img src={VarticalLine}  />
    </>
  )
}

export default HourComp
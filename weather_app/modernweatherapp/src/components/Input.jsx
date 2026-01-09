import React from "react";
import {useWeather} from "../context/Weather"

const Input = (props) =>{
  const weather = useWeather();
  console.log("weather" ,weather);
  
  return(
      <input className = "input-field" type="text" placeholder ={props.placeholder} value ={weather?.City} onChange ={(e) =>{weather.setCity(e.target.value)}} />

  )
};

export default Input;
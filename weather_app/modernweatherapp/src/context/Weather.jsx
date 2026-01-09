import { createContext, useContext, useState } from "react";
import { getWeatherDataForCity, getCurrentWeather } from "../api/index";
const weatherContext = createContext(null);

export const useWeather = () => {
  return useContext(weatherContext);
};

export const WeatherProvider = (props) => {
  const [Data, setData] = useState(null);
  const [City, setCity] = useState(null);
  const fetchData = async (City) => {
    const response = await getWeatherDataForCity(City);
    setData(response);
  };

  const fetchCurrentUserLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      getCurrentWeather(position.coords.latitude, position.coords.longitude).then(data => setData(data));
    });
  };

  return (
    <weatherContext.Provider
      value={{ setCity, City, Data, setData , fetchData, fetchCurrentUserLocation }}
    >
      {props.children}
    </weatherContext.Provider>
  );
};

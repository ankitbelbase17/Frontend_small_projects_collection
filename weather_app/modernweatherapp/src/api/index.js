export const getWeatherDataForCity = async (city)=>{
const result = await fetch(`http://api.weatherapi.com/v1/current.json?key=6a441d4ac6124c7fac7103548242509&q=${city}&aqi=yes`)
return await result.json();
}

export const getCurrentWeather = async (lat , long)=>{
const result = await fetch(`http://api.weatherapi.com/v1/current.json?key=6a441d4ac6124c7fac7103548242509&q=${lat},${long}&aqi=yes`)
return await result.json();
}
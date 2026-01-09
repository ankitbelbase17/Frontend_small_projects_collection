
import './App.css';
import Card from "./components/Card"
import Input from "./components/Input"
import Button from "./components/Button"
import {useWeather} from "./context/Weather"
import {useEffect} from "react";
function App() {
  const weather = useWeather();

  useEffect(()=>{
    weather.fetchCurrentUserLocation();
  } ,[])

  return (
    <div className="App">
     <h1>WEATHER FORECAST</h1>
     <Input placeholder="Enter the city...."/>
     <Button onClick ={() => weather.fetchData(weather?.City)} value ="Search"/>
     <Card/>
     <Button onClick ={() => window.location.reload()} value ="Refresh"/>
    </div>
  );
}

export default App;

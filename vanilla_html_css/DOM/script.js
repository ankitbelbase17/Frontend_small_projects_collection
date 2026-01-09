
const button = document.getElementById("search-button");
const input = document.getElementById("city-input");
const named = document.getElementById("cityName");
const time = document.getElementById("cityTime");
const temperature = document.getElementById("cityTemperature");

async function getdata(cityName){
  const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=6a441d4ac6124c7fac7103548242509&q=${cityName}&aqi=yes`);
  return await promise.json();
}

button.addEventListener("click", async ()=>{
  const val = input.value;
  const result = await getdata(val);
  named.innerText = `${result.location.name} ,${result.location.region} - ${result.location.country}`;
  time.innerText = result.location.localtime;
  temperature.innerText = result.current.temp_c;

} );






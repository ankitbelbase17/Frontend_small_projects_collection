const btn = document.getElementById("btn");
const curre = document.getElementById("curr");

async function successful(position){
 const result=  await getdata(position.coords.latitude , position.coords.longitude)
 console.log(result);
 curre.innerText = `${result.location.name}`;

}

function failed(){
  console.log("Failed to get the location ....")
}




btn.addEventListener("click" , async ()=>{
  const curr =navigator.geolocation.getCurrentPosition(successful, failed);
 
  });

async function getdata(lat , lon){
  const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=6a441d4ac6124c7fac7103548242509&q=${lat},${lon}&aqi=no`)
  return  await promise.json() ;
}


// http://api.weatherapi.com/v1/current.json?key=6a441d4ac6124c7fac7103548242509&q=London&aqi=no

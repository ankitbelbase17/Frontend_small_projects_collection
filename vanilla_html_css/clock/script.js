const button = document.getElementById("stop");
const intervalform = document.getElementById("intervalInput");
const intervalInput = document.getElementById("intervalValue");


// let interval = setInterval(showTime,1000);

// button.addEventListener("click",()=>{
// clearInterval(interval);
// })

// const value = intervalform.value;
// let i =0;
// while( i != value){
//   var intervals = setInterval(showTime , 1000);
//   i++;
// }
// window.addEventListener("load", ()=>{
//   clearInterval(intervals);
// })


let inte;
intervalform.addEventListener("submit" , ()=>{
  let value = parseInt(intervalInput.value);

  console.log(value);
  inte = setInterval(function showTime(value){
    value--;
    const currentTime = new Date();
    document.getElementById("timer").innerText = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`;
    
    if(value <= 0){
      clearInterval(inte);
    }
    
  } , 1000);

});

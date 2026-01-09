const names = document.getElementById("newUser");
const button = document.getElementById("btn");
const usrname = document.getElementById("userName");

button.addEventListener("click" , ()=>{
  const value = names.value;
  localStorage.setItem("name" , value);
  location.reload();
})

window.addEventListener("load" , ()=>{
  const value = localStorage.getItem("name");
  if(value != ""){
    usrname.innerText = value;
  }
  else{
    usrname.innerText = "(Enter valid Name....)";
  }
})
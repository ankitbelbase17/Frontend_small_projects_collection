const fileInput = document.querySelector(".file-input"),
chooseImgBtn = document.querySelector(".choose-img"),
previewImg = document.querySelector(".preview-img img"),
filterOptions = document.querySelectorAll(".filter button"),
rotateOptions = document.querySelectorAll(".rotate button")
filterName = document.querySelector(".filter-info .name"),
filterValue = document.querySelector(".filter-info .value"),
filterSlider = document.querySelector(".slider input"),
resetFilterBtn = document.querySelector(".reset-filter"),
saveImgBtn = document.querySelector(".save-img");




let brightness=100 , saturation =100 , inversion =0 , grayscale = 0;
let rotate = 0 , fliphorizontal =1 , flipvertical =1;

const applyFilters = ()=>{
  previewImg.style.transform = `rotate(${rotate}deg) scale(${fliphorizontal} , ${flipvertical})`;
 previewImg.style.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale})`;
}


const loadImage = () =>{


  let file = fileInput.files[0];
  if(!file) return;
  previewImg.src = URL.createObjectURL(file);
  previewImg.addEventListener("load" , ()=>{
    resetFilterBtn.click();
    document.querySelector(".container").classList.remove("disable");
  })
}

const resetFilter = ()=>{
 brightness=100 ; saturation =100 ;inversion =0 ; grayscale = 0;
 rotate = 0 ; fliphorizontal =1 ;flipvertical =1;
 filterOptions[0].click();
 applyFilters();
}

const saveImage = ()=> {
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
canvas.height = previewImg.naturalHeight;
canvas.width = previewImg.naturalWidth;

ctx.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale})`;
ctx.scale(fliphorizontal,flipvertical);
if(rotate !== 0){
  ctx.rotate(rotate * Math.PI / 180);
}
ctx.translate(canvas.width/2,canvas.height/2)
ctx.drawImage(previewImg , -canvas.width/2 , -canvas.height/2 , canvas.width,canvas.height);

const link = document.createElement("a");
link.download = "image.jpg";
link.href = canvas.toDataURL();
link.click();

}

filterOptions.forEach(option =>{
option.addEventListener("click", ()=>{
  document.querySelector(".filter .active").classList.remove("active");
  option.classList.add("active");
  filterName.innerText = `${option.innerText}`;
  // option.classList.add("active");
  if(option.id === "brightness"){
    filterSlider.max = "200";
    filterSlider.value = `${brightness}`;
    filterValue.innerText = `${brightness}%`;
  }else if( option.id === "saturation"){
    filterSlider.max = "200";
    filterSlider.value = `${saturation}`;
    filterValue.innerText = `${saturation}%`;
  } else if(option.id === "inversion"){
    filterSlider.max = "100";
    filterSlider.value = `${inversion}`;
    filterValue.innerText = `${inversion}%`;

  } else if(option.id === "grayscale"){
    filterSlider.max = "100";
    filterSlider.value = `${grayscale}`;
    filterValue.innerText = `${grayscale}%`;
  }

})

})

const updateFilter = () =>{
 
  filterValue.innerText = `${filterSlider.value}%`;
  const selectedFilter = document.querySelector(".filter .active");

  if(selectedFilter.id === "brightness"){
    brightness = filterSlider.value;
  } else if(selectedFilter.id === "saturation"){
    saturation = filterSlider.value;
  } else if(selectedFilter.id === "inversion"){
    inversion =filterSlider.value;
  } else if(selectedFilter.id === "grayscale"){
    grayscale = filterSlider.value;
  }

applyFilters();
}

rotateOptions.forEach(option =>{
  option.addEventListener("click",()=>{
    console.log(option);
      if(option.id === "left"){
        rotate -= 90;
      } else if(option.id ==="right"){
        rotate += 90;
      } else if(option.id ==="horizontal"){
        fliphorizontal = fliphorizontal === 1 ? -1 : 1  ;
      } else if (option.id ==="vertical"){
        flipvertical = flipvertical === 1 ? -1 : 1 ;
      }
      applyFilters();
   
  });
})


fileInput.addEventListener("change" , loadImage);
filterSlider.addEventListener("input" , updateFilter);
chooseImgBtn.addEventListener("click" , ()=>{
  fileInput.click()
 });
resetFilterBtn.addEventListener("click" ,resetFilter);
saveImgBtn.addEventListener("click" ,saveImage);

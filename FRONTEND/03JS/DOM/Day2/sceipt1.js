//EVENTS- ele.addEventListener('Event name',()=>{})
const bulb = document.querySelector(".bulb")
const btn = document.querySelector("button")

// let flag = true

btn.addEventListener('click',function(){
   if( bulb.classList.toggle("lightUp")){
        btn.textContent = "Off";
   } else {
    btn.textContent = "ON"
   }
  
    // if(flag){
    // bulb.style.backgroundColor = "yellow";
    // btn.textContent = "Off";
    // flag = false
    // } else {
    // bulb.style.backgroundColor = "transparent";
    // btn.textContent = "ON"; 
    // flag = true
    // }
    
})
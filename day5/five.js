// digital clock



// we need to chnage the time throughout in webapage that is why we need callback funtion

setInterval(() =>{
const div= document.querySelector('div');
let time = new Date();
//console.log(time.toLocaleTimeString());
div.textContent = time.toLocaleTimeString(); 
},1000);
// love calculator

const form = document.querySelector('form');
form.addEventListener('submit',(e) =>{
  e.preventDefault();
    const Boy = document.getElementById('Boy').value.length;
    const girl = document.getElementById('girl').value.length;
    const result= Math.pow((Boy + girl)  , 3) % 101;
    document.querySelector('h2').textContent = `result :  ${result}`;
})             


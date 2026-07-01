// background color changer 
// for the bg colorfrom index2.html such that when we choose the color ut will chnge the color cox og =f html code 

const parent = document.getElementById("parent");
parent.addEventListener("click", (e) => {
  const child = e.target;
  const body = document.querySelector('body');
  body.style.backgroundColor = child.id;
});
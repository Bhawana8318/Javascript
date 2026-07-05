// const form = document.querySelector('form');
// const allTask = document.querySelector('#AllTask');
// const input = document.querySelector('input');

// form.addEventListener('submit' ,(e) => {
//   e.preventDefault();
//   const text = input.value.trim(); //do not extra space 

//   if(text =="")
//     return;
 
  
//   const parent = document.createElement('div');
//   parent.style.marginTop = "20px";

//   //task button
//   const task = document.createElement('span');
//   task.textContent = text;
//   task.style.marginRight = "20px";

//   // delete styling
//   const deleteButton =  document.createElement('button');
//   deleteButton.textContent = "Delete"; 
//   deleteButton.style.width = "50px";


//   // done ki styling 
//   const doneButton = document.createElement('button');
//   doneButton.textContent = "done";
//   doneButton.style.width = "50px";
//   doneButton.style.marginRight = "10px";

//   parent.append(task , doneButton , deleteButton);

//   allTask.append(parent);


//   deleteButton.addEventListener('click' , () => {
//     parent.remove();

//   })

//   doneButton.addEventListener('click' , () => {
//     task.style.textDecoration = 'line-through';
//     task.style.color = 'grey';
//   })
//   form.reset();

// })

const form = document.querySelector('form');
const allTask = document.querySelector('#AllTask');
const input = document.querySelector('input');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();

  if (text === "") return;

  const parent = document.createElement('div');
  parent.style.marginTop = "15px";
  parent.style.display = "flex";
  parent.style.alignItems = "center";
  parent.style.justifyContent = "center";

  // task text
  const task = document.createElement('span');
  task.textContent = text;
  task.style.marginRight = "20px";
  task.style.fontSize = "18px";

  // delete button
  const deleteButton = document.createElement('button');
  deleteButton.textContent = "Delete";
  deleteButton.style.width = "70px";
  deleteButton.style.padding = "5px";
  deleteButton.style.marginLeft = "10px";
  deleteButton.style.border = "2px solid red";
  deleteButton.style.borderRadius = "4px";
  deleteButton.style.background = "black";
  deleteButton.style.color = "red";
  deleteButton.style.cursor = "pointer";

  // done button
  const doneButton = document.createElement('button');
  doneButton.textContent = "Done";
  doneButton.style.width = "70px";
  doneButton.style.padding = "5px";
  doneButton.style.marginRight = "10px";
  doneButton.style.border = "2px solid green";
  doneButton.style.borderRadius = "4px";
  doneButton.style.background = "black";
  doneButton.style.color = "green";
  doneButton.style.cursor = "pointer";

  parent.append(task, doneButton, deleteButton);
  allTask.append(parent);

  // delete functionality
  deleteButton.addEventListener('click', () => {
    parent.remove();
  });

  // done functionality
  doneButton.addEventListener('click', () => {
    task.style.textDecoration = 'line-through';
    task.style.color = 'grey';
  });

  form.reset();
});

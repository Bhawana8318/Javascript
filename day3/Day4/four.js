//income text calculator 
const form =  document.querySelector('form');
form.addEventListener('submit',  (e) => {
  e.preventDefault();
   const income = document.querySelector('#income');
   const amount = parseInt(income.value);


   const result = document.querySelector('#result');
   if(amount < 1200000){
      totalTax = 0;

   } else if( amount <= 1500000){
      totalTax= (amount-1200000)*0.15;
   } else if( amount <= 2000000){
      totalTax = (amount-1500000)*0.2 + 45000;
   }
   else if( amount <= 2400000){
      totalTax = (amount-2000000)*0.25 + 145000;
   }
   else 
   {
      totalTax = (amount-2400000)*0.3 + 245000;
   }
   result.textContent = `Your total tax is ${totalTax}`;
    form.reset();
})





       

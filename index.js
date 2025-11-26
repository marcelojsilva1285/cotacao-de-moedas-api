import {formatCurrency} from './valueFormatting.js'
import {priceCurrency} from './app.js'


const inputAmount = document.getElementById('amount-input');



inputAmount.addEventListener('input', async () => {

  // 1. Converte o input para número.
  const amount = Number(inputAmount.value)
  const selectCurrency = document.getElementById('currency-select').value; 

  // Pega o elemento do resultado para facilitar a limpeza
  const totalAmountElement = document.getElementById('total-amount')

  if (amount) {
    
    const currency = await priceCurrency(selectCurrency)

    const totalPayable = amount * currency.compra

    console.log("formating", formatCurrency(totalPayable))
   
    console.log(currency.compra)
   
   totalAmountElement.textContent = `${formatCurrency(totalPayable)}`
  }else{
    totalAmountElement.textContent = `R$ 00`
  }
  
});



 


 
 
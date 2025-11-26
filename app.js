// export function currencySelection() {
//   const selectCurrency = document.getElementById('currency-select').value; 

//   return selectCurrency;
// }

export async function priceCurrency(selectCurrency) {
  

 const response = await fetch(`https://br.dolarapi.com/v1/cotacoes/${selectCurrency}`)

 const data = await response.json()

  return data  
}
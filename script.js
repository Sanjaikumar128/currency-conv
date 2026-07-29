// Base Currency = USD

const exchangeRates = {

    USD: 1,
    INR: 87,
    EUR: 0.85,
    GBP: 0.74,
    JPY: 148

};

function convertCurrency(){

    let amount = parseFloat(document.getElementById("amount").value);

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;

    if(isNaN(amount) || amount <= 0){

        document.getElementById("result").innerHTML =
        "Please enter a valid amount.";

        return;
    }

    let usdAmount = amount / exchangeRates[from];

    let convertedAmount = usdAmount * exchangeRates[to];

    document.getElementById("result").innerHTML =
    `${amount} ${from} = <br><br> ${convertedAmount.toFixed(2)} ${to}`;

}
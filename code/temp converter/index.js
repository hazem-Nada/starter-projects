const textbox = document.getElementById('tempInput');
const cToF = document.getElementById('cToF');
const fToC = document.getElementById('fToC');
const result = document.getElementById('result');
let temp;

function convert(){
    temp = Number(textbox.value);
    if(cToF.checked){
        result.textContent = "To Fahrenheit: " + ((temp * 9/5) + 32).toFixed(1) + " °F";

    }
    else if(fToC.checked){
        result.textContent = "To Celsius: " + ((temp - 32) * 5/9).toFixed(1) + " °C";
    }
    else{
         result.textContent = "Please select a conversion type.";
    }
}


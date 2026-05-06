const tempInput = document.getElementById('tempInput');
const fromUnit = document.getElementById('fromUnit');
const resVal1 = document.getElementById('resVal1');
const resVal2 = document.getElementById('resVal2');
const resTitle1 = document.getElementById('resTitle1');
const resTitle2 = document.getElementById('resTitle2');
const clearBtn = document.getElementById('clearBtn');

function performConversion() {
    const val = parseFloat(tempInput.value);
    const unit = fromUnit.value;

    if (isNaN(val)) {
        resVal1.innerText = "--";
        resVal2.innerText = "--";
        return;
    }

    if (unit === "C") {
        resTitle1.innerText = "Fahrenheit";
        resVal1.innerText = ((val * 9/5) + 32).toFixed(2) + " °F";
        resTitle2.innerText = "Kelvin";
        resVal2.innerText = (val + 273.15).toFixed(2) + " K";
    } 
    else if (unit === "F") {
        resTitle1.innerText = "Celsius";
        resVal1.innerText = ((val - 32) * 5/9).toFixed(2) + " °C";
        resTitle2.innerText = "Kelvin";
        resVal2.innerText = (((val - 32) * 5/9) + 273.15).toFixed(2) + " K";
    } 
    else if (unit === "K") {
        resTitle1.innerText = "Celsius";
        resVal1.innerText = (val - 273.15).toFixed(2) + " °C";
        resTitle2.innerText = "Fahrenheit";
        resVal2.innerText = (((val - 273.15) * 9/5) + 32).toFixed(2) + " °F";
    }
}

// Events trigger conversion immediately
tempInput.addEventListener('input', performConversion);
fromUnit.addEventListener('change', performConversion);

// Clear function
clearBtn.addEventListener('click', () => {
    tempInput.value = "";
    resVal1.innerText = "--";
    resVal2.innerText = "--";
});
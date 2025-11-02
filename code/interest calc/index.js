

function caluclate() {
    const totalAmount = document.getElementById("total-amount");
    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const yearsInput = document.getElementById("years");

    let principal = principalInput.value;
    let rate = rateInput.value / 100;
    let years = yearsInput.value;

    if (principal <0 || isNaN(principal) || rate <0 || isNaN(rate) || years <0 || isNaN(years)) {
        alert("Please enter valid values.");
        principalInput.value = 0;
        rateInput.value = 0;
        yearsInput.value = 0;
    }
    else{
        let total = principal * Math.pow((1 + rate),1 * years);
        totalAmount.textContent = total.toLocaleString(undefined, {style: 'currency', currency: 'EUR'});
    }

    

}
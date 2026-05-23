const billInput = document.getElementById("bill");

const customTipInput = document.getElementById("customTip");

const peopleInput = document.getElementById("people");

const tipAmount = document.getElementById("tipAmount");

const grandTotal = document.getElementById("grandTotal");

const perPerson = document.getElementById("perPerson");



function calculateTip() {

    const bill = Number(billInput.value);

    const tip = Number(customTipInput.value);

    const people = Number(peopleInput.value);



    const tipValue = bill * (tip / 100);

    const total = bill + tipValue;

    const eachPerson = total / people;



    tipAmount.textContent = tipValue.toFixed(2);

    grandTotal.textContent = total.toFixed(2);

    perPerson.textContent = eachPerson.toFixed(2);

}



billInput.addEventListener("input", calculateTip);

customTipInput.addEventListener("input", calculateTip);

peopleInput.addEventListener("input", calculateTip);
resetBtn.addEventListener("click", function () {

    billInput.value = "";

    customTipInput.value = "";

    peopleInput.value = "";



    tipAmount.textContent = "0";

    grandTotal.textContent = "0";

    perPerson.textContent = "0";

});
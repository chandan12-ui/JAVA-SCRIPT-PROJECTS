const billInput = document.querySelector(".input-rupee");
const tipButtons = document.querySelectorAll(".percentage");
const peopleInput = document.querySelector(".people");
const customButton = document.querySelector(".custom");

const tipAmountElement = document.querySelector(".tip");
const totalAmountElement = document.querySelector(".total");

const resetButton = document.querySelector(".reset");

let billAmount = 0;
let tipPercentage = 0;
let numberOfPeople = 0;

// Bill Amount
billInput.addEventListener("keydown", (element) => {
    if (element.key === "Enter") {
        billAmount = Number(billInput.value);
        // calculateBill();
    }
});

// Tip Percentage Buttons
tipButtons.forEach(button => {

    button.addEventListener("click", () => {

        removeActiveClasses();

        button.classList.add("active");

        tipPercentage = Number(
            button.textContent.replace("%", "")
        );

        // calculateBill();
    });

});

// Custom Percentage
customButton.addEventListener("click", () => {

    removeActiveClasses();

    customButton.classList.add("active");

    const customValue = Number(
        prompt("Enter Tip Percentage")
    );

    if (!isNaN(customValue) && customValue > 0) {
        tipPercentage = customValue;
        // calculateBill();
    }
});


// Remove Active Class
function removeActiveClasses() {

    tipButtons.forEach(button => {
        button.classList.remove("active");
    });

    customButton.classList.remove("active");
}

// Number Of People
peopleInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        numberOfPeople = Number(peopleInput.value);

        calculateBill();
    }
});

// Calculate Function
function calculateBill() {

    if (
        billAmount > 0 &&
        tipPercentage > 0 &&
        numberOfPeople > 0
    ) {

        const totalTip =(tipPercentage / 100) * billAmount;

        const tipPerPerson =totalTip / numberOfPeople;

        const totalPerPerson =(billAmount + totalTip) / numberOfPeople;

        tipAmountElement.textContent = tipPerPerson.toFixed(2);

        totalAmountElement.textContent = totalPerPerson.toFixed(2);
    }
}



// Reset
resetButton.addEventListener("click", () => {

    billAmount = 0;
    tipPercentage = 0;
    numberOfPeople = 0;

    billInput.value = "";
    peopleInput.value = "";

    tipAmountElement.textContent = "0.00";
    totalAmountElement.textContent = "0.00";

    removeActiveClasses();
});

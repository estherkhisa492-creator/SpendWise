// ======================================
// SPENDWISE - JAVASCRIPT FOUNDATION
// ======================================

// 1. VARIABLES AND APPLICATION DATA

let monthlyBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

let expenseList = [];


// 2. FUNCTION TO COLLECT USER INPUT

function startBudget() {

    // Ask the user to enter their monthly budget
    let budgetInput = prompt(
        "Enter your monthly budget in KES:"
    );

    // Check whether the user cancelled
    if (budgetInput === null) {
        console.log("Budget setup cancelled.");
        return;
    }

    // Convert input from string to number
    monthlyBudget = Number(budgetInput);

    // Validate the budget
    if (budgetInput.trim() === "" ||
        !Number.isFinite(monthlyBudget) ||
        monthlyBudget <= 0) {

        alert("Please enter a valid budget greater than zero.");
        return;
    }

    // Reset previous expense information
    expenseList = [];
    totalExpenses = 0;

    // Ask how many expenses the user wants to enter
    let numberInput = prompt(
        "How many expenses would you like to record?"
    );

    if (numberInput === null) {
        console.log("Expense entry cancelled.");
        return;
    }

    let numberOfExpenses = Number(numberInput);

    if (
        numberInput.trim() === "" ||
        !Number.isInteger(numberOfExpenses) ||
        numberOfExpenses < 0
    ) {
        alert("Please enter a valid whole number of expenses.");
        return;
    }

    // Collect each expense
    for (let i = 0; i < numberOfExpenses; i++) {

        let expenseName = prompt(
            "Enter the name of expense " + (i + 1) + ":"
        );

        if (expenseName === null || expenseName.trim() === "") {
            alert("Expense name cannot be empty. Please start again.");
            return;
        }

        let expenseInput = prompt(
            "Enter the amount for " + expenseName + " in KES:"
        );

        if (expenseInput === null) {
            console.log("Expense entry cancelled.");
            return;
        }

        let expenseAmount = Number(expenseInput);

        if (
            expenseInput.trim() === "" ||
            !Number.isFinite(expenseAmount) ||
            expenseAmount < 0
        ) {
            alert("Please enter a valid expense amount.");
            return;
        }

        // Store expense information in an object
        let expense = {
            name: expenseName,
            amount: expenseAmount
        };

        expenseList.push(expense);
    }

    // Calculate and display results
    calculateTotalExpenses();
    calculateRemainingBalance();
    displayResults();
}


// 3. FUNCTION TO CALCULATE TOTAL EXPENSES

function calculateTotalExpenses() {

    totalExpenses = 0;

    for (let expense of expenseList) {
        totalExpenses += expense.amount;
    }

    return totalExpenses;
}


// 4. FUNCTION TO CALCULATE REMAINING BALANCE

function calculateRemainingBalance() {

    remainingBalance = monthlyBudget - totalExpenses;

    return remainingBalance;
}


// 5. FUNCTION TO DISPLAY RESULTS

function displayResults() {

    console.log("===== SPENDWISE BUDGET REPORT =====");

    console.log("Monthly Budget: KES " +
        monthlyBudget.toFixed(2));

    console.log("Total Expenses: KES " +
        totalExpenses.toFixed(2));

    console.log("Remaining Balance: KES " +
        remainingBalance.toFixed(2));

    console.log("-----------------------------------");

    console.log("EXPENSE DETAILS:");

    for (let expense of expenseList) {
        console.log(
            expense.name + ": KES " +
            expense.amount.toFixed(2)
        );
    }

    console.log("-----------------------------------");

    if (remainingBalance > 0) {
        console.log("Status: You are within your budget.");
    } else if (remainingBalance === 0) {
        console.log("Status: You have used your entire budget.");
    } else {
        console.log("Status: You have exceeded your budget.");
    }

    // Update the webpage
    document.getElementById("budget").textContent =
        "KES " + monthlyBudget.toFixed(2);

    document.getElementById("expenses").textContent =
        "KES " + totalExpenses.toFixed(2);

    document.getElementById("balance").textContent =
        "KES " + remainingBalance.toFixed(2);

    alert("Your SpendWise budget report is ready! Check the dashboard and browser console.");
}

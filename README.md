# SpendWise - JavaScript Foundation

## Project Description

SpendWise is a simple personal budgeting application designed
to help users manage their monthly budgets and track expenses.

Users can enter their monthly budget, record different expenses,
and calculate their total spending and remaining balance.

The application uses JavaScript to process user input,
perform calculations, and display budget results.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## JavaScript Concepts Implemented

### 1. Variables

The application uses variables to store important budgeting data.

Examples:

- `monthlyBudget` stores the user's monthly budget.
- `totalExpenses` stores the total amount spent.
- `remainingBalance` stores the money left after expenses.
- `expenseList` stores individual expense records.

### 2. Data Types

The project uses different JavaScript data types:

- Number: Budget and expense amounts.
- String: Expense names and user input.
- Array: Stores multiple expenses.
- Object: Stores an expense name and its amount.
- Boolean: Used in validation and comparison conditions.

### 3. User Input

The application collects information using JavaScript's
`prompt()` function.

Users provide:

- Their monthly budget.
- The number of expenses.
- The name of each expense.
- The amount of each expense.

The input is converted into numbers using `Number()`.

### 4. Budget Calculations

SpendWise calculates total expenses by adding all recorded
expense amounts.

The remaining balance is calculated using:

Remaining Balance = Monthly Budget - Total Expenses

For example:

Monthly Budget = KES 10,000

Total Expenses = KES 6,000

Remaining Balance = KES 4,000

### 5. Functions

Functions organize the application into reusable sections.

The project includes:

- `startBudget()` - Collects and validates user input.
- `calculateTotalExpenses()` - Calculates total spending.
- `calculateRemainingBalance()` - Calculates the remaining money.
- `displayResults()` - Displays the budget report.

### 6. Loops and Conditional Statements

A `for` loop collects multiple expenses.

A `for...of` loop calculates and displays expense information.

Conditional statements check user input and determine whether
the user is within or above their budget.

### 7. Displaying Results

The application displays calculated information in:

- The browser console.
- The SpendWise dashboard.

The console displays the monthly budget, total expenses,
remaining balance, individual expenses, and budget status.

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Click the Start Budget Tracking button.
5. Enter your monthly budget.
6. Enter the number of expenses.
7. Enter the expense names and amounts.
8. View the results on the dashboard.
9. Open Developer Tools and select Console to see the full report.

## Project Structure

SpendWise/
- index.html
- style.css
- script.js
- README.md

## Author

SpendWise JavaScript Foundation Project.

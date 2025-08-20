/*
Scenario: You are building a calculator for an online math game. The
calculator must include functionality to perform the following:
● Absolute Value Calculation: Given any number, return its absolute
value.
● Power Calculation: Calculate and return the value of a base raised to
a specific power.
● Square Root Finder: Calculate the square root of a number.
● Maximum and Minimum Finder: From a given set of numbers,
determine the largest and smallest values.
● Random Number Generator: Generate a random integer within a
specified range.
● Custom Rounding: Round a number to a specified number of decimal
places.
*/
//Step-by-Step Tasks:
//1. Write a function for each operation listed above using the Math
//module.
function absoluteValue(num) {
    return Math.abs(num);
}
// Test absoluteValue function
console.log(absoluteValue(-45.67));

// Power Calculation
function power(base, exponent) {
    return Math.pow(base, exponent);
}
// Test power function
console.log(power(5, 3));

function squareRoot(num) {
    return Math.sqrt(num);
}
// Test squareRoot function
console.log(squareRoot(144));

function findMaxMin(numbers) {
    return {
        max: Math.max(...numbers),
        min: Math.min(...numbers)
    };
}
// Test findMaxMin function
console.log(findMaxMin([3, 78, -12, 0.5, 27]));

function randomNumber(num) { return Math.floor(Math.random() * 50) + 1 }
// Test randomNumber function
console.log(randomNumber(50));

function twoDecimals(num) {
    return Math.round(num * 100) / 100;
}
// Test twoDecimals function
console.log(twoDecimals(23.67891));





/*2. Test each function with sample inputs to ensure it works as intended.
3. Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values.
4. Test the calculator by performing the following:
● Find the absolute value of - 45.67.
● Raise 5 to the power of 3.
● Calculate the square root of 144.
● Determine the largest and smallest values from[3, 78, -12,
    0.5, 27].
● Generate a random number between 1 and 50.
1
● Round 23.67891 to 2 decimal places.
*/

// Step 3: Combine functions into a calculator program
function calculator() {
    const choice = prompt(
        `What would you like to calculate?
1. Absolute Value
2. Power Calculation
3. Square Root
4. Highest Number
5. Smallest Number
6. Random Number
7. Round to Decimal Places
Enter the number of your choice:`
    );

    switch (choice) {
        case "1":
            const num1 = Number(prompt("Enter a number:"));
            alert("Absolute value: " + absoluteValue(num1));
            break;
        case "2":
            const base = Number(prompt("Enter the base:"));
            const exponent = Number(prompt("Enter the exponent:"));
            alert("Result: " + power(base, exponent));
            break;
        case "3":
            const num2 = Number(prompt("Enter a number:"));
            alert("Square root: " + squareRoot(num2));
            break;
        case "4":
            const arr1 = prompt("Enter numbers separated by commas:").split(",").map(Number);
            alert("Highest number: " + highestNumber(arr1));
            break;
        case "5":
            const arr2 = prompt("Enter numbers separated by commas:").split(",").map(Number);
            alert("Smallest number: " + smallestNumber(arr2));
            break;
        case "6":
            const max = Number(prompt("Enter the maximum value:"));
            alert("Random number: " + randomNumber(max));
            break;
        case "7":
            const num3 = Number(prompt("Enter a number:"));
            const decimals = Number(prompt("Enter decimal places:"));
            alert("Rounded number: " + roundToDecimals(num3, decimals));
            break;
        default:
            alert("Invalid choice. Please try again.");
    }
}
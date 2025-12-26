// 1- Create a function that accepts a variable and returns its type
function checkType(value){
    return typeof value;
}
// 2- Create functions for addition, subtraction, multiplication, and
// division

function add(a , b){
    return a + b;
}

function subtract(a , b){
    return a - b;
}

function multiply(a , b){
    return a * b;
}

function divide(a , b){
    return a / b;
}
// 3- Create a function that checks if a value is NaN.
function isANumber(value){
    if(typeof value === NaN){
        console.log("This is not a number")
        return true
    }else{
        console.log("This is a number")
        return false
    }
}
// 4- Create a function that returns true if a number is even and false
// if odd
function OddEven(num){
    if(num % 2 === 0){
        console.log("This is even number")
        return true
    }else{
        console.log("This is odd number")
        return false
    }}

// 5- Create a function that concatenates two strings with a space in
// between
function ConcatenateStrings(str1 , str2){
    return str1 + " " + str2;
}

// 6- Create a function that converts a string to uppercase
function UpperCase(value){
    return UpperCase(value)
}

// 7- Create a function that takes a string and an index then returns
// the character at a given index in the string
function charOfString(str , index){
    return str[index];
}

// 8- Create a function that takes a name as input and returns a
// greeting message with that name
function HelloName(name){
    return "Hello " + name;
}

// 9- Create a function that checks if a value is null or undefined
function isNull(value){
    if(value === null){
        console.log("This is null value")
        return true
    }else{
        console.log("This is not null value")
    }
}

// 10- Create a function that generates a random number between two values
function randomNum( num1 , num2) {
    let result = Math.random() * (num2 - num1) + num1;
    return result
}

// 11- Create a function that takes a number , checks its value and
// return “Positive” or “Negative” or “Zero”

function isPostive(num){
    if(num > 0){
        console.log("This is positive number")
        return true
    }else if(num === 0){
        console.log("This is zero")
       
    } else{
        console.log("This is not positive number")
    }
}

// 12 Create a function that safely evaluates a mathematical expression and handles errors gracefully.

function evalute(exp) {
  try {
    let result = Function("return " + exp)();
    return result;
  } catch (error) {
    return "Invalid math expression";
  }
}



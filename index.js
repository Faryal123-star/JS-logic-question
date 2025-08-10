
    var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var sum = num1 + num2;
    alert( "The sum is:"+sum);


    var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var num3 = parseFloat(prompt("Enter the third number"));
    var sum = num1 + num2+ num3;
    alert( "The sum is:"+sum);

    var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var sum = num1 + num2;
    alert( "The sum is:"+sum);

    
   var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var sum = num1 + num2;
    var difference = num1 - num2;
    var product = num1 * num2;
    var quotient= num2 !== 0 ? num1 /num2 : "cannot divide by zero"
    alert(`Sum: ${sum}, Difference: ${difference}, Product: ${product}, Quotient: ${quotient}`);

    var name = prompt("Enter your name:");
    var num1 = parseFloat(prompt("Enter the first number:"));
    var num2 = parseFloat(prompt("Enter the second number:"));
    var sum = num1 + num2;
    alert(`Hello ${name}, the sum of ${num1} and ${num2} is ${sum}`);
     
  
    var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var sum = num1 + num2;
    console.log( "The sum is:" + sum);



    var num1 = prompt("Enter the first number");
    var num2 = prompt("Enter the second number");
    if(!isNaN(num1) &&!isNaN(num2)) {
        num1=parseFloat(num1);
        num2=parseFloat(num2);
        var sum = num1 + num2;
        alert( "The sum is:"+sum);
    } else{
        alert("Error: both inputs must be Number.")
    }


    var num = parseFloat(prompt("Enter a number:"));
    var result = num + 10;
    alert("The result is " + result);

    var num1 = parseFloat(prompt("Enter the first number"));
    var num2 = parseFloat(prompt("Enter the second number"));
    var sum = num1 + num2;
    var result = sum % 2 === 0 ?
    "even":"odd";
    alert(`The sum is ${result}`);

    var num1 = parseFloat(prompt("Enter the first number:"));
    var operator = prompt("Enter the operator (+,-,*,/):");
    var num2 = parseFloat(prompt("Enter the second number:"));
    var  result

    switch (operator) {
    case"+":
        result = num1 + num2;
        break;
    case"-":
        result = num1 - num2;
        break;
    case"*":
        result = num1 * num2;
        break;
    case"/":
        result = num2 !== 0 ? num1 /num2 : "cannot divide by zero";
        break;
    default:
       result ="invalid operator";
    
    }
    alert ("Result: = " + result)
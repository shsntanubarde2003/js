// Escape Sequences in Strings.

/****
 *  \' Single quote
 * \" Double quote
 * \\ Backslash
 * \n New line 
 * \r Carriage return
 * \t Tab
 * \b Backspace
 * \f Form feed
 ****/
//------------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// var st = (' programming\'shantanu');
// var ts = ('\\ programming\"shantanu');
// var tt = ('\n programming shantanu');
// var pt = ('\r programming shantanu');
// var et = ('\t programming shantanu');
// var bt = ('\b programming shantanu');
// var ft = ('\f programming shantanu')
// document.writeln(st,ts,tt,pt,et,bt,ft);
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// var fullname =  prompt("Enter your name : ");
// var message = "!Hay "+ fullname +" welcome to our group.";
// document.writeln(message);
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// << Bracket Notification.

// var FirstLetterofLastName = " ";
// var LastName = "Shantanu";
// FirstLetterofLastName = LastName[0];
// document.writeln(FirstLetterofLastName);
// document.writeln(LastName[0]);
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// << Word Blanck.

// function WordBlanck(first,second,third,fourth){
//     var result = "";
//     result += "The " + first + " " + second + third + "  To the Store " + " " + fourth;
//     return result;
// }
// document.writeln(WordBlanck("dog", "big", "ran", "quickly"));//The dog big ran To the Store quickly 
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// << Nested Array.

// var myarray = [["First",1],["second",2]];
// console.log(myarray);//(array1),(array2)
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// << Access Multi-Dimensional Array with Sndexes.

// var myarray = [[1, 2, 3], [4, 5, 6],[7, 8, 9], [[10, 11, 12], 13, 14]]; 
// var may = myarray[0][2];
// document.writeln(may);//3
//------------------------------------------------------------------------------------


// ----------------------------------------------------------------------------------
// << Push in Array.

// var ourarray = ["shan", "ji", "name"];
// ourarray.push(["shantanu","barde"]);
// console.log(ourarray);//['shan', 'ji', 'name', Array(2)]
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------
// << Manipulation with POP().

// var myarray =[1, 2, 3];
// var removeMyarray = myarray.pop();
// console.log(myarray);//[1, 2]
//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------

// Qusetion 1> Write a JavaScript program to find the maximum of two numbers.

// let num1 = 10;
// let num2 = 2;

// let max = Math.max(num1, num2);
// console.log("The maximum number is:", max);


//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------


//Question 2> Write a program to check if a number is even or odd.

// let a = parseInt(prompt("Enter your value for cheking Odd or Even: "));

// if (a%2 == 0){
//     console.log("Value is Even: ");

// }else{
//     console.log("Value is Odd");

// }

//----------------------------------------------------------------------------------


//----------------------------------------------------------------------------------

// Question 3> Write a function to find the factorial of a number

// function fact(n) {
//     let num = 1;
//     for (let i = 2; i <= n; i++) {
//         num *= i;
//     }
//     return num;
// }
// // fact(5);
// document.body.innerHTML = "Factorial is: " + fact(3);



//----------------------------------------------------------------------------------

//----------------------------------------------------------------------------------

// Question 4> Input: A number Task: Return true if it's prime, else false.

// function isPrime(n) {
//   if (n <= 1) return false;
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }
// document.body.innerHTML = "<b>Factorial is: </b>" + isPrime(4);

//----------------------------------------------------------------------------------

//----------------------------------------------------------------------------------

// function maximum(arr){
//     return Math.max(...arr);
// }

// const numbers = [10, 50, 32, 89, 2];
// document.body.innerHTML = "<b>Maximum number is: </b>" + maximum(numbers);
//----------------------------------------------------------------------------------

let fruits = ["Apple", "Banana"];
fruits.pop();
fruits.push("Kiwi");
// console.log(fruits);



//----------------------------------------------------------------------------------
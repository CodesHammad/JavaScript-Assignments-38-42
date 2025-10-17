// Q1
// function power(a,b) {
//     let base = parseInt(prompt("Enter the base"))
//     let exponent = parseFloat(prompt("Enter the exponent"))
//     let result = Math.pow(base, exponent)
//     return result
// }
// console.log(power())


// // Q2
// function leapYear() {
//     let year = parseInt(prompt("Enter a year"))
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return year + " is a leap year"
//     } else {
//         return year + " is not a leap year"
//     }
// }
// console.log(leapYear())

// Q3
// function areaOfTriangle() {
//     let a = parseFloat(prompt("Enter length of side a"))
//     let b = parseFloat(prompt("Enter length of side b"))
//     let c = parseFloat(prompt("Enter length of side c"))
//     let s = (a + b + c) / 2;                                   // (10+10+10)/2 = 15
//     let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));     // √(15(15-10)(15-10)(15-10)) = √(15*5*5*5) = √1875 = 43.30127018922193
//     return "Area of triangle is " + area
// }
// console.log(areaOfTriangle())

// Q4
// function mainFunction() {
//     let marks1 = parseInt(prompt("Enter marks of English subject "))
//     let marks2 = parseInt(prompt("Enter marks of Mathematics subject "))
//     let marks3 = parseInt(prompt("Enter marks of Science subject "))
//     let avg = average(marks1, marks2, marks3)
//     let percent = percentage(marks1, marks2, marks3)
//     console.log("Average is " + avg)
//     console.log("Percentage is " + percent + "%")
// }

// function average(marks1, marks2, marks3) {
//     return (marks1 + marks2 + marks3) / 3;
// }
// function percentage(marks1, marks2, marks3) {
//     return ((marks1 + marks2 + marks3) / 300) * 100;
// }
// mainFunction()

// Q5
// function indexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] == char) {
//             return i;
//         }
//     }
//     return -1;
// }
// let stringInput = prompt("Enter a string")
// let charInput = prompt("Enter a word you find the indexOf the string")
// console.log(indexOf(stringInput, charInput))


// Q6
// function vowelsDelete() {
//     let sentence = prompt("Enter a sentence");
//     let result = sentence.replace(/[aeiouAEIOU]/g , "");
//     console.log(result)
// }
// vowelsDelete();


// Q7
// function countDoubleVowels(text) {
//   text = text.toLowerCase(); // sab letters chhote kar do (easy comparison)
//   let count = 0;

//   for (let i = 0; i < text.length - 1; i++) {
//     let first = text[i];
//     let second = text[i + 1];

//     switch (true) {
//       case isVowel(first) && isVowel(second):
//         count++;
//         break;
//     }
//   }

//   return count;
// }

// function isVowel(ch) {
//   switch (ch) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//       return true;
//     default:
//       return false;
//   }
// }

// let sentence = prompt("Enter a line of text:");
// let result = countDoubleVowels(sentence);

// alert("Total occurrences of two vowels in succession: " + result);


// Q8
// function distanceConverter() {
//     let distanceInKm = parseFloat(prompt("Enter distance between two cities in kilometers"))
//     let distanceInMeters = distanceInKm * 1000;
//     let distanceInFeet = distanceInKm * 3280.84;
//     let distanceInInches = distanceInKm * 39370.1;
//     let distanceInCentimeters = distanceInKm * 100000;
//     console.log("Distance in Meters: " + distanceInMeters + " m")
//     console.log("Distance in Feet: " + distanceInFeet + " ft")
//     console.log("Distance in Inches: " + distanceInInches + " in")
//     console.log("Distance in Centimeters: " + distanceInCentimeters + " cm")
// }
// distanceConverter();


// Q9
// function overtimePay() {
//     let hoursWorked = parseFloat(prompt("Enter total hours worked"))
//     let overtimeHours = hoursWorked - 40;
//     let overtimeRate = 12.00; // per hour
//     let overtimePayment = 0;
//     if (overtimeHours > 0) {
//         overtimePayment = overtimeHours * overtimeRate;
//     }
//     console.log("Overtime Payment is $" + overtimePayment.toFixed(2))
// }
// overtimePay();


// Q10
// function calculateNotes(amount) {
//     let note100 = 0, note50 = 0, note10 = 0;
//     note100 = Math.floor(amount / 100);
//     amount = amount % 100;
//     note50 = Math.floor(amount / 50);
//     amount = amount % 50;
//     note10 = Math.floor(amount / 10);
//     amount = amount % 10;
//     alert(
//         "Currency Notes Breakdown:\n" +
//         "100 Rupee Notes: " + note100 + "\n" +
//         "50 Rupee Notes: " + note50 + "\n" +
//         "10 Rupee Notes: " + note10
//     );
// }

// // Take input from user
// let amount = parseInt(prompt("Enter the amount to withdraw (in rupees):"));

// // Call function
// calculateNotes(amount);

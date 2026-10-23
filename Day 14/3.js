// 1. Program to check whether a number is positive, negative, or zero
function checkNumberType(num) {
    if (num > 0) {
        return `${num} is positive.`;
    } else if (num < 0) {
        return `${num} is negative.`;
    } else {
        return `${num} is zero.`;
    }
}
console.log("1.", checkNumberType(7));
console.log("   ", checkNumberType(-4));
console.log("   ", checkNumberType(0));

// 2. Program to check whether a number is even or odd
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return `${num} is even.`;
    } else {
        return `${num} is odd.`;
    }
}
console.log("2.", checkEvenOdd(10));
console.log("   ", checkEvenOdd(9));

// 3. Program to check whether a person is eligible to vote based on age
function checkVotingEligibility(age) {
    if (age >= 18) {
        return "Eligible to vote.";
    } else {
        return "Not eligible to vote.";
    }
}
console.log("3.", checkVotingEligibility(21));
console.log("   ", checkVotingEligibility(16));

// 4. Program to check whether a student has passed or failed based on marks
function checkPassFail(marks) {
    if (marks >= 40) {
        return "Passed.";
    } else {
        return "Failed.";
    }
}
console.log("4.", checkPassFail(75));
console.log("   ", checkPassFail(30));

// 5. Program to check whether a number is greater than 100
function isGreaterThan100(num) {
    if (num > 100) {
        return `${num} is greater than 100.`;
    } else {
        return `${num} is not greater than 100.`;
    }
}
console.log("5.", isGreaterThan100(150));
console.log("   ", isGreaterThan100(90));

// 6. Program to find the greater of two numbers
function greaterOfTwo(a, b) {
    if (a > b) {
        return `${a} is greater than ${b}.`;
    } else if (b > a) {
        return `${b} is greater than ${a}.`;
    } else {
        return "Both numbers are equal.";
    }
}
console.log("6.", greaterOfTwo(10, 20));

// 7. Program to find the smaller of two numbers
function smallerOfTwo(a, b) {
    if (a < b) {
        return `${a} is smaller than ${b}.`;
    } else if (b < a) {
        return `${b} is smaller than ${a}.`;
    } else {
        return "Both numbers are equal.";
    }
}
console.log("7.", smallerOfTwo(14, 9));

// 8. Program to check whether a person is eligible for a driving license based on age
function checkDrivingEligibility(age) {
    if (age >= 18) {
        return "Eligible for driving license.";
    } else {
        return "Not eligible for driving license.";
    }
}
console.log("8.", checkDrivingEligibility(22));
console.log("   ", checkDrivingEligibility(17));

// 9. Program to check whether a given year is a leap year
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return `${year} is a leap year.`;
    } else {
        return `${year} is not a leap year.`;
    }
}
console.log("9.", isLeapYear(2024));
console.log("   ", isLeapYear(2023));

// 10. Program to check whether a student has distinction, first class, second class, or failed based on percentage
function classifyPercentage(percent) {
    if (percent >= 75) {
        return "Distinction.";
    } else if (percent >= 60) {
        return "First Class.";
    } else if (percent >= 50) {
        return "Second Class.";
    } else {
        return "Failed.";
    }
}
console.log("10.", classifyPercentage(82));
console.log("    ", classifyPercentage(68));
console.log("    ", classifyPercentage(55));
console.log("    ", classifyPercentage(45));

// 11. Program to check whether a number is divisible by 5
function isDivisibleBy5(num) {
    if (num % 5 === 0) {
        return `${num} is divisible by 5.`;
    } else {
        return `${num} is not divisible by 5.`;
    }
}
console.log("11.", isDivisibleBy5(25));
console.log("    ", isDivisibleBy5(13));

// 12. Program to check whether a person is eligible for a discount when purchase amount is ₹5000 or more
function checkDiscountEligibility(amount) {
    if (amount >= 5000) {
        return "Eligible for discount.";
    } else {
        return "Not eligible for discount.";
    }
}
console.log("12.", checkDiscountEligibility(6000));
console.log("    ", checkDiscountEligibility(3500));

// 13. Program to find the largest of three numbers
function largestOfThree(a, b, c) {
    if (a >= b && a >= c) {
        return `${a} is the largest.`;
    } else if (b >= a && b >= c) {
        return `${b} is the largest.`;
    } else {
        return `${c} is the largest.`;
    }
}
console.log("13.", largestOfThree(12, 25, 8));

// 14. Program to check whether a given character is a vowel or consonant
function vowelOrConsonant(ch) {
    const letter = ch.toLowerCase();
    if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u') {
        return `${ch} is a vowel.`;
    } else {
        return `${ch} is a consonant.`;
    }
}
console.log("14.", vowelOrConsonant('A'));
console.log("    ", vowelOrConsonant('m'));

// 15. Program to display the day name based on a number from 1 to 7
function dayName(day) {
    switch (day) {
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        case 7:
            return "Sunday";
        default:
            return "Invalid day number.";
    }
}
console.log("15.", dayName(3));
console.log("    ", dayName(9));

// 16. Program to display the month name based on a number from 1 to 12
function monthName(month) {
    switch (month) {
        case 1:
            return "January";
        case 2:
            return "February";
        case 3:
            return "March";
        case 4:
            return "April";
        case 5:
            return "May";
        case 6:
            return "June";
        case 7:
            return "July";
        case 8:
            return "August";
        case 9:
            return "September";
        case 10:
            return "October";
        case 11:
            return "November";
        case 12:
            return "December";
        default:
            return "Invalid month number.";
    }
}
console.log("16.", monthName(10));
console.log("    ", monthName(15));

// 17. Program to check whether a username and password are correct or incorrect
function login(username, password) {
    const validUser = "admin";
    const validPass = "12345";

    if (username === validUser && password === validPass) {
        return "Username and password are correct.";
    } else if (username === validUser && password !== validPass) {
        return "Incorrect password.";
    } else if (username !== validUser && password === validPass) {
        return "Incorrect username.";
    } else {
        return "Username and password are incorrect.";
    }
}
console.log("17.", login("admin", "12345"));
console.log("    ", login("admin", "11111"));

// 18. Program to check whether a person is eligible for a job based on age and qualification
function checkJobEligibility(age, qualification) {
    if (age >= 18 && qualification === "Graduate") {
        return "Eligible for the job.";
    } else {
        return "Not eligible for the job.";
    }
}
console.log("18.", checkJobEligibility(24, "Graduate"));
console.log("    ", checkJobEligibility(20, "12th"));

// 19. Program to calculate electricity charges based on units consumed using different charge ranges
function calculateElectricityCharges(units) {
    let charge = 0;

    if (units <= 50) {
        charge = units * 3.5;
    } else if (units <= 100) {
        charge = 50 * 3.5 + (units - 50) * 4.0;
    } else if (units <= 200) {
        charge = 50 * 3.5 + 50 * 4.0 + (units - 100) * 5.2;
    } else {
        charge = 50 * 3.5 + 50 * 4.0 + 100 * 5.2 + (units - 200) * 6.5;
    }

    return `Electricity charge for ${units} units is ₹${charge.toFixed(2)}.`;
}
console.log("19.", calculateElectricityCharges(80));
console.log("    ", calculateElectricityCharges(250));

// 20. Program to calculate a student's grade based on marks using if, else if, and else
function calculateGrade(marks) {
    if (marks >= 90) {
        return "Grade A";
    } else if (marks >= 80) {
        return "Grade B";
    } else if (marks >= 70) {
        return "Grade C";
    } else if (marks >= 60) {
        return "Grade D";
    } else if (marks >= 50) {
        return "Grade E";
    } else {
        return "Fail";
    }
}
console.log("20.", calculateGrade(85));
console.log("    ", calculateGrade(42));

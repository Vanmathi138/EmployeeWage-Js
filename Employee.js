
const IS_PRESENT = 1; 
let empCheck1 = Math.floor(Math.random() * 2); 

if (empCheck1 === IS_PRESENT) {
    console.log("Employee is Present");
} else {
    console.log("Employee is Absent");
}

// UC 2: Calculate Daily Employee Wage

const PART_TIME = 1;
const FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

let empCheck2 = Math.floor(Math.random() * 3); 
let empHours = 0;

switch (empCheck2) {
    case PART_TIME:
        empHours = PART_TIME_HOURS;
        break;
    case FULL_TIME:
        empHours = FULL_TIME_HOURS;
        break;
    default:
        empHours = 0;
}

let dailyWage = empHours * WAGE_PER_HOUR;

console.log("Employee Work Hours:", empHours);
console.log("Daily Employee Wage: $" + dailyWage);

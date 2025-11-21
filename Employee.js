
// Use Case 3: Refactor to get work hours using a function

const PART_TIME = 1;
const FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

function getWorkHours(empCheck) {
    switch (empCheck) {
        case PART_TIME:
            return PART_TIME_HOURS;
        case FULL_TIME:
            return FULL_TIME_HOURS;
        default:
            return 0; 
    }
}

let empCheck = Math.floor(Math.random() * 3);
let empHours = getWorkHours(empCheck);

let dailyWage = empHours * WAGE_PER_HOUR;

console.log("Employee Work Hours:", empHours);
console.log("Daily Employee Wage: $" + dailyWage);

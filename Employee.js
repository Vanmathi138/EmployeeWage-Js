// UC 4: Calculate Monthly Employee Wage

const PART_TIME = 1;
const FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const WORKING_DAYS = 20;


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

let totalHours = 0;

for (let day = 1; day <= WORKING_DAYS; day++) {
    let empCheck = Math.floor(Math.random() * 3); 
    let dailyHours = getWorkHours(empCheck);
    totalHours += dailyHours;
    console.log(`Day ${day}: Work Hours = ${dailyHours}`);
}

let monthlyWage = totalHours * WAGE_PER_HOUR;
console.log("Total Work Hours in Month:", totalHours);
console.log("Monthly Employee Wage: $" + monthlyWage);

// UC 6: Store Daily Wage in Array

const PART_TIME = 1;
const FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const MAX_WORKING_DAYS = 20;
const MAX_WORKING_HOURS = 160;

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
let totalDays = 0;
let dailyWages = []; 
while (totalHours < MAX_WORKING_HOURS && totalDays < MAX_WORKING_DAYS) {
    totalDays++;
    let empCheck = Math.floor(Math.random() * 3); 
    let dailyHours = getWorkHours(empCheck);

  
    if (totalHours + dailyHours > MAX_WORKING_HOURS) {
        dailyHours = MAX_WORKING_HOURS - totalHours;
    }

    totalHours += dailyHours;

    let dailyWage = dailyHours * WAGE_PER_HOUR;
    dailyWages.push(dailyWage); 

    console.log(`Day ${totalDays}: Work Hours = ${dailyHours}, Daily Wage = $${dailyWage}`);
}

let totalWage = totalHours * WAGE_PER_HOUR;

console.log("Total Days Worked:", totalDays);
console.log("Total Work Hours:", totalHours);
console.log("Total Employee Wage: $" + totalWage);
console.log("Daily Wages Array:", dailyWages);

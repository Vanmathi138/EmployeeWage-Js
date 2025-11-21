// Uc 7: Employee Wage with Objects and Arrow Functions

const PART_TIME = 1;
const FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const MAX_WORKING_DAYS = 20;
const MAX_WORKING_HOURS = 160;


const getWorkHours = (empCheck) => {
    switch (empCheck) {
        case PART_TIME: return PART_TIME_HOURS;
        case FULL_TIME: return FULL_TIME_HOURS;
        default: return 0;
    }
};

let totalHours = 0;
let totalDays = 0;
let empDailyRecords = []; 

while (totalHours < MAX_WORKING_HOURS && totalDays < MAX_WORKING_DAYS) {
    totalDays++;
    let empCheck = Math.floor(Math.random() * 3);
    let dailyHours = getWorkHours(empCheck);

    if (totalHours + dailyHours > MAX_WORKING_HOURS) {
        dailyHours = MAX_WORKING_HOURS - totalHours;
    }

    totalHours += dailyHours;
    let dailyWage = dailyHours * WAGE_PER_HOUR;

    empDailyRecords.push({ day: totalDays, dailyHours, dailyWage });
}

const totalWage = empDailyRecords.reduce((total, rec) => total + rec.dailyWage, 0);

const dayWageMap = empDailyRecords.map(rec => `Day ${rec.day} => $${rec.dailyWage}`);

const fullTimeWage = FULL_TIME_HOURS * WAGE_PER_HOUR;
const fullTimeDays = empDailyRecords.filter(rec => rec.dailyWage === fullTimeWage).map(rec => rec.day);

const firstFullTimeDay = empDailyRecords.find(rec => rec.dailyWage === fullTimeWage)?.day;

const allFullTime = empDailyRecords.every(rec => rec.dailyWage === fullTimeWage);

const partTimeWage = PART_TIME_HOURS * WAGE_PER_HOUR;
const hasPartTime = empDailyRecords.some(rec => rec.dailyWage === partTimeWage);

const daysWorked = empDailyRecords.filter(rec => rec.dailyHours > 0).length;

console.log("Total Wage: $" + totalWage);
console.log("Daily Wages Map:", dayWageMap);
console.log("Days with Full Time Wage:", fullTimeDays);
console.log("First Day with Full Time Wage:", firstFullTimeDay);
console.log("All days full time wage?:", allFullTime);
console.log("Is there any Part Time Wage?:", hasPartTime);
console.log("Total Days Employee Worked:", daysWorked);

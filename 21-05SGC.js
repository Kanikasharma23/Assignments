let sub1 = 85;
let sub2 = 90;
let sub3 = 70;
let sub4 = 80;
let sub5 = 75;

let total = sub1 + sub2 + sub3 + sub4 + sub5;
let percentage = (total / 500) * 100;
let grade;
if (percentage >= 90) {
    grade = "A";
}
else if (percentage >= 75) {
    grade = "B";
}
else if (percentage >= 60) {
    grade = "C";
}
else {
    grade = "Fail";
}
console.log("Total Marks:", total);
console.log("Percentage:", percentage + "%");
console.log("Grade:", grade);
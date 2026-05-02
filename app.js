// Q1: Student Marks
function checkStudentResult() {
    var m1 = Number(document.getElementById("marks1").value);
    var m2 = Number(document.getElementById("marks2").value);
    var ans = document.getElementById("result1");
    var avg = (m1 + m2) / 2;
    
    if (m1 < 40 || m2 < 40) ans.innerText = "Fail";
    else if (avg >= 75) ans.innerText = "Excellent";
    else if (avg >= 60) ans.innerText = "Good";
    else if (avg >= 50) ans.innerText = "Pass";
    else ans.innerText = "Fail";
}

// Q2: Login
var tries = 0;
function checkLogin() {
    var u = document.getElementById("username").value;
    var p = document.getElementById("password").value;
    var ans = document.getElementById("result2");
    if (u === "admin" && p === "password123") ans.innerText = "Login Successful";
    else if (u !== "admin") ans.innerText = "Access Denied";
    else { tries++; ans.innerText = tries > 2 ? "Too many attempts" : "Incorrect Password"; }
}
function resetLogin() { tries = 0; document.getElementById("username").value = ""; document.getElementById("password").value = ""; document.getElementById("result2").innerText = ""; }

// Q3: Billing
function calculateBill() {
    var n = document.getElementById("productName").value;
    var ans = document.getElementById("result3");
    var price = 0;
    if (n === "laptop") price = 4500;
    else if (n === "phone") price = 2500;
    else if (n === "tablet") price = 3000;
    else if (n === "camera") price = 8000;
    if (price > 0) ans.innerText = "Price: " + price;
    else ans.innerText = "Product not available";
}

// Q4: Working Hours
function checkWorkingStatus() {
    var h = Number(document.getElementById("hoursWorked").value);
    var ans = document.getElementById("result4");
    if (h >= 8) ans.innerText = "Full Day";
    else if (h >= 4) ans.innerText = "Partial";
    else ans.innerText = "Absent";
}

// Q5: Password
function checkPasswordStrength() {
    var p = document.getElementById("checkPassword").value;
    var ans = document.getElementById("result5");
    if (p.length < 6) ans.innerText = "Weak";
    else ans.innerText = "Strong";
}

// Q6: Bank
var bal = 0;
function makeDeposit() {
    var d = Number(document.getElementById("depositAmount").value);
    var ans = document.getElementById("result6");
    bal = Number(document.getElementById("currentBalance").value);
    bal = bal + d;
    document.getElementById("currentBalance").value = bal;
    ans.innerText = "Balance: " + bal;
}

// Q7: Attendance
function checkAttendance() {
    var d = Number(document.getElementById("daysPresent").value);
    var ans = document.getElementById("result7");
    var per = (d / 30) * 100;
    if (per >= 75) ans.innerText = "Eligible";
    else if (per >= 50) ans.innerText = "Warning";
    else ans.innerText = "Not Eligible";
}

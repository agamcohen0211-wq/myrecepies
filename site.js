// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
function togglePassword() {
    const x = document.getElementById("Password");
    x.type = x.type === "password" ? "text" : "password";
}

function CheckUserName() {
    var value = document.getElementById("UserName").value;
    var required = document.getElementById("UserName_Reqired");
    var length = document.getElementById("UserName_Length");
    if (value.length == 0){
        required.style.color = "red";
        length.style.color = "dimgray";
        return false;
    }
    else if (value.length < 3 || value.length > 6){
        length.style.color = "red";
        required.style.color = "dimgray";
        return false;
    }
    else{
        length.style.color = "black";
        required.style.color = "black";
        return true;
    }

}
function CheckPassword() {
    var value = document.getElementById("Password").value;
    var required = document.getElementById("Password_Reqired");
    var length = document.getElementById("Password_Length");
    if (value.length == 0) {
        required.style.color = "red";
        length.style.color = "dimgray";
        return false;
    }
    else if (value.length < 4 || value.length > 7) {
        length.style.color = "red";
        required.style.color = "dimgray";
        return false;
    }
    else {
        length.style.color = "black";
        required.style.color = "black";
        return true;
    }
}

function CheckFirstName() {
    var value = document.getElementById("FirstName").value;
    var required = document.getElementById("FirstName_Reqired");
    var length = document.getElementById("FirstName_length");

    if (value.length == 0) {
        required.style.color = "red";
        length.style.color = "dimgray";
        return false;
    }
    else if (value.length < 2 || value.length > 9) {
        length.style.color = "red";
        required.style.color = "dimgray";
        return false;
    }
    else {
        length.style.color = "black";
        required.style.color = "black";
        return true;
    }
}

function CheckLastName() {
    var value = document.getElementById("LastName").value;
    var required = document.getElementById("LastName_Reqired");
    var length = document.getElementById("LastName_length");

    if (value.length == 0) {
        required.style.color = "red";
        length.style.color = "dimgray";
        return false;
    }
    else if (value.length < 2 || value.length > 9) {
        length.style.color = "red";
        required.style.color = "dimgray";
        return false;
    }
    else {
        length.style.color = "black";
        required.style.color = "black";
        return true;
    }
}

function CheckPhoneNum() {
    var value = document.getElementById("PhoneNum").value;
    var required = document.getElementById("PhoneNum_Reqired");
    var length = document.getElementById("PhoneNum_Length");

    if (value.length == 0) {
        required.style.color = "red";
        length.style.color = "dimgray";
        return false;
    }
    else if (value.length != 10) {
        length.style.color = "red";
        required.style.color = "dimgray";
        return false;
    }
    else {
        length.style.color = "black";
        required.style.color = "black";
        return true;
    }
}

function CheckEmail() {
    var value = document.getElementById("Email").value;
    var required = document.getElementById("Email_Reqired");
    if (value.length == 0) {
        required.style.color = "red";
        return false;
    }
    else {
        required.style.color = "black";
        return true;
    }
}

//function CheckDate() {
//    var value = document.getElementById("Date").value;
//    var required = document.getElementById("Date_Reqired");
//    if (value.length == 0) {
//        required.style.color = "red";
//        return false;
//    }
//    else {
//        required.style.color = "black";
//        return true;
//    }
//}

document.addEventListener("DOMContentLoaded", function () {
    var acc = document.getElementsByClassName("accordion");

    for (var i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function () {
            this.classList.toggle("active");
            var panel = this.nextElementSibling;

            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    }
});

// 1. פונקציית חסימה מיוחדת לעמוד הלוג-אין (רק שם משתמש וסיסמה)
function CheckLoginForm() {
    var isUserValid = CheckUserName();
    var isPassValid = CheckPassword();

    // אם אחד מהם לא תקין (החזיר false), חוסמים את השליחה
    if (isUserValid == false || isPassValid == false) {
        return false;
    }
    return true; // הכל תקין, אפשר להתחבר!
}

// 2. פונקציית חסימה מיוחדת לעמוד הרגיסטר (בודקת את כל השדות)
function CheckRegisterForm() {
    var isUserValid = CheckUserName();
    var isPassValid = CheckPassword();
    var isFirstValid = CheckFirstName();
    var isLastValid = CheckLastName();
    var isPhoneValid = CheckPhoneNum();
    var isEmailValid = CheckEmail();

    // אם לפחות שדה אחד נכשל, חוסמים את ההרשמה
    if (isUserValid == false || isPassValid == false || isFirstValid == false || isLastValid == false || isPhoneValid == false || isEmailValid == false) {
        return false;
    }
    return true; // הכל תקין, אפשר להירשם!
}


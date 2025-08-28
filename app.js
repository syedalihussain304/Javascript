var lowerData = "abcdefghijklmnopqrstuvwxyz";
var upperData = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var numData   = "0123456789";
var symData   = "!@#$%^&*()";

var passwordInput   = document.getElementById("PasswordInpute");
var passwordLength  = document.getElementById("PasswordLength");
var upper           = document.getElementById("upper");
var lower           = document.getElementById("lower");
var num             = document.getElementById("num");
var sym             = document.getElementById("sym");

function getRandomChar(data) {
  return data[Math.floor(Math.random() * data.length)];
}

function generate(password = "") {
  var length = +passwordLength.value;
  if (!upper.checked && !lower.checked && !num.checked && !sym.checked) {
    alert("Select at least one option");
    return;
  }
  if (upper.checked) password += getRandomChar(upperData);
  if (lower.checked) password += getRandomChar(lowerData);
  if (num.checked)   password += getRandomChar(numData);
  if (sym.checked)   password += getRandomChar(symData);
  while (password.length < length) {
    let allData = "";
    if (upper.checked) allData += upperData;
    if (lower.checked) allData += lowerData;
    if (num.checked)   allData += numData;
    if (sym.checked)   allData += symData;
    password += getRandomChar(allData);
  }
  passwordInput.value = password;
}

function myfun() {
  generate();
}



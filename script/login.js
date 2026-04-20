console.log("Login functionality comming");

document.getElementById("login-btn").addEventListener("click", function () {
  //1- get the mobile number input
  const numberInput = document.getElementById("input-number");
  const contactNumber = numberInput.value;
  

  //2- get the pin input
  const inputPin = document.getElementById("input-pin");
  const pin = inputPin.value;
  console.log(pin);
  //3- match pin & mobile number
  if (contactNumber && pin == "1234") {
    // window.location.replace("/home.html");
    window.location.assign("/home.html");
  } else {
    //3-2 false:::>> alert> return
    alert("login Failed");
    return;
  }
});

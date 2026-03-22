function showError(input, message){
  input.style.border = "2px solid red";

  let small = input.nextElementSibling;
  if(!small || small.tagName !== "SMALL"){
    small = document.createElement("small");
    input.parentNode.appendChild(small);
  }

  small.innerText = message;
  small.style.color = "red";
}

function showSuccess(input){
  input.style.border = "2px solid green";

  let small = input.nextElementSibling;
  if(small){
    small.innerText = "";
  }
}

let fname = document.getElementById("fname");

fname.addEventListener("input", function(){
  let namePattern = /^[A-Za-z ]+$/;

  if(fname.value === ""){
    showError(fname, "First name is required");
  }
  else if(!namePattern.test(fname.value)){
    showError(fname, "Invalid first name (no numbers allowed)");
  }
  else{
    showSuccess(fname);
  }
});

let lname = document.getElementById("lname");

lname.addEventListener("input", function(){
  let namePattern = /^[A-Za-z ]+$/;

  if(lname.value === ""){
    showError(lname, "Last name is required");
  }
  else if(!namePattern.test(lname.value)){
    showError(lname, "Invalid last name (no numbers allowed)");
  }
  else{
    showSuccess(lname);
  }
});

let phone = document.getElementById("phone");

phone.addEventListener("input", function(){
  let phonePattern = /^[0-9]{10}$/;

  if(phone.value === ""){
    showError(phone, "Phone number is required");
  }
  else if(!phonePattern.test(phone.value)){
    showError(phone, "Invalid phone number (must be 10 digits)");
  }
  else{
    showSuccess(phone);
  }
});

let email = document.getElementById("email");

email.addEventListener("input", function(){
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(email.value === ""){
    showError(email, "Email is required");
  }
  else if(!emailPattern.test(email.value)){
    showError(email, "Invalid email format");
  }
  else{
    showSuccess(email);
  }
});

document.getElementById("form").addEventListener("submit", function(e){

  e.preventDefault();

  let isValid = true;

  if(fname.value === "" || !/^[A-Za-z ]+$/.test(fname.value)){
    showError(fname, "Invalid first name");
    isValid = false;
  }

  if(lname.value === "" || !/^[A-Za-z ]+$/.test(lname.value)){
    showError(lname, "Invalid last name");
    isValid = false;
  }

  if(phone.value === "" || !/^[0-9]{10}$/.test(phone.value)){
    showError(phone, "Invalid phone number");
    isValid = false;
  }

  if(email.value === "" || !/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email.value)){
    showError(email, "Invalid email");
    isValid = false;
  }

  if(isValid){
    document.getElementById("success").innerText =
      "Application submitted successfully!";
  }

});
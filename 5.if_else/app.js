// console.log("Hello World");
let condition = 5 == 6;
if(condition){
    console.log("5 is Equal to 5");
    
}else{
    console.log("5 is not Equal to 6");
}

let user_email = prompt("Enter your email");
let user_password = prompt("Enter your password");

let database_email = "adil@gmail.com";
let database_password = "12345";

let verify =  user_email == database_email && user_password == database_password;
console.log(verify);

if(verify){
    console.log("Login");

    window.location.href = "./index.html";
}else{
    console.log("Invalid Credentials");
}



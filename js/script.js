let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {

    if (index >= slides.length) {
        slideIndex = 0;
    }

    if (index < 0) {
        slideIndex = slides.length - 1;
    }

    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    dots.forEach(function (dot) {
        dot.classList.remove("active-dot");
    });

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
}

function changeSlide(direction) {
    slideIndex += direction;
    showSlide(slideIndex);
}

function currentSlide(index) {
    slideIndex = index;
    showSlide(slideIndex);
}

function conform() {
    // alert("order sucessfully submitted")
    // window.location.href="./index.html"


    let localEmail = localStorage.getItem("signupemail")
    let localPassword = localStorage.getItem("signuppassword")

    if (localEmail !== null && localPassword !== null) {
        alert("order sucessfully submitted")
        window.location.href = "./index.html"

    } else {
        window.location.href = "./login.html"

    }
}




// document.addEventListener("DOMContentLoaded", function () {

//     let signupForm = document.getElementById("signupForm");

//     if (signupForm) {

//         signupForm.addEventListener("submit", function (e) {

//             e.preventDefault();

//             let username = document.getElementById("username").value;
//             let email = document.getElementById("email").value;
//             let password = document.getElementById("password").value;
//             let confirmPassword = document.getElementById("confirmPassword").value;

//             if (password !== confirmPassword) {
//                 alert("Password does not match!");
//                 return;
//             }

//             localStorage.setItem("signupemail", email);
//             localStorage.setItem("signuppassword", password);


//             alert("Signup Successful!");

//             window.location.href = "login.html";
//         });

//     }


//     let loginForm = document.getElementById("loginForm");

//     if (loginForm) {

//         loginForm.addEventListener("submit", function (e) {

//             e.preventDefault();

//             let email = document.getElementById("email").value;
//             let password = document.getElementById("password").value;



//             if (!email && !password) {
//                 alert("Please Signup First!");
//                 window.location.href = "index.html";
//                 return;
//             }


//             let localEmail = localStorage.getItem("signupemail")
//             let localPassword = localStorage.getItem("signuppassword")

//             if (email === localEmail && password === localPassword) {

//                 alert("Login Successful!");

//                 window.location.href = "index.html";

//             } else {

//                 alert("Invalid Email or Password!");

//             }

//         });

//     }

// });


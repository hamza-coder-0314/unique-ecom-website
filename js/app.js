
let email = document.getElementById("email");
let password = document.getElementById("password")
let loginEmail = document.getElementById("loginemail")
let loginPassword = document.getElementById("loginpassword")

function signUp() {
    console.log(email.value, password.value);

    localStorage.setItem('signupemail', email.value);
    localStorage.setItem('signuppassword', password.value)

    window.location.href = "login.html"

}
let signupBtn = document.getElementById("signup");
let loginBtn = document.getElementById("login");
let logoutBtn = document.getElementById("logout");
let profileImg = document.getElementById("profile")

// logoutBtn.style.display = "none";

let localEmail = localStorage.getItem("signupemail")
let localPassword = localStorage.getItem("signuppassword")

if (localEmail === null && localPassword === null) {

    logoutBtn.style.display = "none";
    profileImg.style.display = "none"


} else {

    loginBtn.style.display = "none"
    signupBtn.style.display = "none"

}
function login() {
    console.log(loginEmail.value, loginPassword.value);

    let lgemail = localStorage.getItem('signupemail')
    console.log(lgemail);
    let lgpassword = localStorage.getItem('signuppassword')
    console.log(lgpassword);
}
function logout() {
    localStorage.removeItem("signupemail");
    localStorage.removeItem("signuppassword");
}

let productcount = document.getElementById("productcount")

// productcount.value = 1;

function increaseValue() {

    let value = productcount.value

    productcount.value = ++value


}

function decreaseValue() {

    let value = productcount.value


    if (productcount.value > 1) {
        productcount.value = --value;

    } else {
        productcount.value = 1
    }
}

// let obj = {
//     productName: "ali",
//     productDetail: "sufyan",
//     productPrice: "apple",
//     productquantity: "mango",
//     productimg: "../http.flasah",

// }


let productname = document.getElementById("productname");
let productprice = document.getElementById("productprice");
let productdetail = document.getElementById("productdetail");
let productcolor = document.getElementById("productcolor");
let images = document.getElementById("images")
let pro = document.getElementById("productcount")


function addtocard() {
    let obj = {
        productName: productname.innerText,
        productPrice: productprice.innerText,
        productdescription: productdetail.innerText,
        productcolor: productcolor.value,
        images: images.src,
        productcount: productcount.value

    }
    localStorage.setItem("productdeta", JSON.stringify(obj));
    alert("card add sucessfully")
    console.log(JSON.stringify(obj));
}



let prodname = document.getElementById("prodname")

let productData = localStorage.getItem("productdeta");

console.log(JSON.parse(productData));
let pdata = JSON.parse(productData)

prodname.innerText = pdata.productName
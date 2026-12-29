
let email = document.getElementById("email");
let password = document.getElementById("password")
let loginEmail = document.getElementById("loginemail")
let loginPassword = document.getElementById("loginpassword");

const token = localStorage.getItem("token")
// console.log(localStorage.getItem("token"));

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

// if (token) {

// logoutBtn.style.display = "none";
// profileImg.style.display = "none"


// } else {

//     signupBtn.style.display = "none"
//     loginBtn.style.display = "none"

// }
// function login() {
//     console.log(loginEmail.value, loginPassword.value);

//     let lgemail = localStorage.getItem('signupemail')
//     console.log(lgemail);
//     let lgpassword = localStorage.getItem('signuppassword')
//     console.log(lgpassword);
// }
function logout() {
    localStorage.removeItem("signupemail");
    localStorage.removeItem("signuppassword");
    localStorage.removeItem("token")
    window.location.href = "login.html"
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

// let prodnam = document.getElementById("prodname")e

// let productData = localStorage.getItem("productdeta");
// if (!productData) {

//     console.log(JSON.parse(productData));
//     let pdata = JSON.parse(productData)

//     prodname.innerText = pdata.productName

// }


let container = document.getElementById("container")

// let products;

async function getdata(params) {


    try {
        // let response = await fetch('https://dummyjson.com/openapi.json',
        let response = await fetch('https://dummyjson.com/products',
            { method: "GET" }
        )
        const result = await response.json();

        console.log(result);



        // console.log(result.products[0].title);
        // console.log(result.products[0].brand);
        // console.log(result.products[0].description);
        // console.log(result.products[0].price);
        // console.log(result.products[0].rating);
        // console.log(result.products[0].category);
        // // console.log(result.products[0].images[0]);

        // name.textContent = result.products[0].title
        // price.textContent = result.products[0].brand
        // para.textContent = result.products[0].description
        // price.textContent = result.products[0].price
        // rating.textContent = result.products[0].rating
        // category.textContent = result.products[0].category
        // images.src = result.products[0].images[0]
        for (let i = 0; i < result.products.length; i++) {


            let product = `
            <div id="card" class="card">
            
            
            <div class="car-card">
            <img src="${result.products[i].images[0]}">
        <div class="car-content">
        <h2 class="car-title">${result.products[i].title}</h2>
        <p class="car-desc">${result.products[i].description}</p>
        <div class="car-price">${result.products[i].price}</div>
        <a href="../../cardsfile/card1.html?id=${result.products[i].id}" class="details-btn">View Details</a>
        </div>
        </div>
        
        `

            container.innerHTML += product
        }

        let products = await result.products;
        console.log(products);
        const queryParams = new URLSearchParams(window.location.search);
        // 2. Get the values using the exact key names
        const productId = queryParams.get("id");
        let data = products.filter(product => {
            return (
                product.id === Number(productId)
            )
        });

        console.log(data);



    } catch {

        console.log("error");
    }
}





getdata()


// ================login work start==================

let username = document.getElementById('username');
let Password = document.getElementById('password');

async function Login() {
    // console.log("hello world");




    try {

        let response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({

                username: username.value,
                password: password.value,
                expiresInMins: 30,

            }),
            credentials: 'include' // Include cookies (e.g., accessToken) in the request
        })

        const result = await response.json();

        if (result.message === "Invalid credentials") {
            alert("Invalid credentials")
            console.log(result.message);

        } else {

            console.log(username.value);
            console.log(password.value);

            alert("login success")

            localStorage.setItem("token", result.accessToken);
            window.location.href = "profile.html"
        }
    } catch {

        console.log("error");
    }
}




function decodeJwt(token) {
    try {
        // 1. Get the payload (the second part between the dots)
        const base64Url = token.split('.')[1];

        // 2. Convert Base64Url to standard Base64
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

        // 3. Decode Base64 and handle UTF-8/Unicode characters safely
        const jsonPayload = decodeURIComponent(
            window.atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error("Invalid JWT token:", error);
        return null;
    }
}

// Example usage in script.js:


if (token) {

    const decodedData = decodeJwt(token);


    let image = document.getElementById("image")
    let id = document.getElementById("id")
    let head = document.getElementById("head")
    let title = document.getElementById("title")
    let gender = document.getElementById("gender")
    let iat = document.getElementById("iat")
    let exp = document.getElementById("exp")
    let susername = document.getElementById("username")

    susername.innerText = decodedData.username
    image.src = decodedData.image
    id.innerText = decodedData.id
    head.innerText = decodedData.firstName
    title.innerText = decodedData.lastName
    email.innerText = decodedData.email
    gender.innerText = decodedData.gender
    iat.innerText = decodedData.iat
    exp.innerText = decodedData.exp

    console.log(decodedData);




}





// ================login work end==================




// if (!token) {

//     window.location.href = "login.html"
//     // { sub: "1234567890", name: "John Doe", iat: 1516239022 }
// } else {

//     window.location.href = "index.html"
// }




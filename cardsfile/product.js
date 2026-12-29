  let container = document.getElementById("container");
  let images = document.getElementById("images");
  let productname = document.getElementById("productname");
  let productprice = document.getElementById("productprice");
  let productDetail = document.getElementById("productdetail");
  let productDetail_1 = document.getElementById("productdetail-1");
  let productDetail_2 = document.getElementById("productdetail-2");
  let brand = document.getElementById("brand");
  let category = document.getElementById("category");
  let rating = document.getElementById("rating");
  let shippingInformation = document.getElementById("shippingInformation");
  let warrantyInformation = document.getElementById("warrantyInformation");
  let minimumOrderQuantity = document.getElementById("minimumOrderQuantity");

  productname.innerText = "apple"

  
  const queryParams = new URLSearchParams(window.location.search);
        // 2. Get the values using the exact key names
        const productId = queryParams.get("id");
        let data = products.filter(product => {
            return (
                product.id === Number(productId)
            )
        });

        console.log(data);
document.addEventListener("DOMContentLoaded",()=>{
    displaycart()
})

function displaycart(){
    let cart = JSON.parse(localStorage.getItem("cartitems")) || [];
    let Cart_Content = document.getElementById("Cart_Content");
    let totalprice = document.getElementById("Total_Price");
    let totalbill = 0;

    if(cart.length === 0){
        Cart_Content.innerHTML = "<p>Your cart is empty</p>"
        totalprice.innerText = "Total Price: ₹0"
    }
    cart.map((product,i)=>{
        totalbill += Math.floor((product.price)*90)
        // console.log(product,i);
        let newproduct = document.createElement("div")
        newproduct.setAttribute("class","Prod-info")
        newproduct.innerHTML = `
        <img src = "${product.thumbnail}"/>
        <h1 id="product-title">${product.title}</h1>
        <span id="product-price">Price: <span id="currency">&#8377;</span> <span id="price_value">${Math.floor(product.price)*90}</span></span>
        <span id="Brand_Name">Brand:<span class="normal">${product.brand}</span></span><br/>
        <span id="Category_Name">Category:<span class="normal">${product.category}</span></span><br/>
        <p id="Description_para">Description:<span class="normal">${product.description}</span></span></p>
        <button id="Remove_from_Cart" onclick="removefromcart(${i})">Remove from Cart</button>`;

        Cart_Content.append(newproduct)  
    })
    totalprice.innerHTML = `<h1>Total Price: ₹${totalbill}</h1>`
    console.log(totalbill);
}

function removefromcart(index){
    let cart = JSON.parse(localStorage.getItem("cartitems"));
    cart.splice(index,1)
    localStorage.setItem("cartitems",JSON.stringify(cart))
    location.reload()
}


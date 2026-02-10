let products=[];

function fetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        console.log(val.products);
        products=val.products
        localStorage.setItem("allproducts",JSON.stringify(products))
        displayProduct(products)
    })
    function displayProduct(prod){
        let output = ""
        prod.map((val)=>{
            output += `
            <main>
                <div id="image">
                    <img src = "${val.thumbnail}"/>
                    <h3>${val.title}</h3>
                    <div id="rating">
                    <span id="rating_name">Rating:${val.rating}</span>
                    </div>
                    <div id="price">
                    <span id="price_tag">Price:&#8377;${Math.round(val.price)*90}</span>
                    </div>
                    <div id="instock">
                    <span id="instock_tag">Stock:${val.stock}</span>
                    </div>
                    <button onclick="Details(${val.id})">Details</button>
                </div>
            </main>`
        })
        document.getElementById("Product_Container").innerHTML=output
    }
    document.getElementById("Searchbar").addEventListener("input",function searchitem(event){
    let searchterm = event.target.value.toLowerCase();
    let filterdproduct = products.filter((v)=>{
        return (
            v.title.toLowerCase().includes(searchterm) ||
            v.category.toLowerCase().includes(searchterm)
        );
    })
    displayProduct(filterdproduct)
})
}
fetchData()

function Details(ProductId){
    console.log(ProductId);
    localStorage.setItem("ProductId",ProductId)
    window.location.href="./Details.html"
}
document.getElementById("cart")
cart.addEventListener("click",(()=>{
    window.location.href = "./Cart.html"
}))
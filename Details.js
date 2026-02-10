document.addEventListener("DOMContentLoaded",function(){
    let Productdetails = document.getElementById("Details_Conatainer")
    let allproducts = JSON.parse(localStorage.getItem("allproducts"))
    let ProductId = localStorage.getItem("ProductId")

    if (allproducts && ProductId){
        let selectedProduct = allproducts.find((v)=>{
            return v.id == ProductId
        })
        console.log(selectedProduct);
        if(selectedProduct){
            Productdetails.innerHTML = `
            <main>
            <div id="Details_Conataier">
            <img src = "${selectedProduct.thumbnail}"/>
                <h1 id="Title_Heading">${selectedProduct.title}</h1>
                <span id="Brand_Name">Brand:<span class="normal">${selectedProduct.brand}</span></span><br/>
                <span id="Category_Name">Category:<span class="normal">${selectedProduct.category}</span></span><br/>
                <p id="Description_para">Description:<span class="normal">${selectedProduct.description}</span></span></p>
                <span id="price_tag">Price: <span id="currency">&#8377;</span> <span id="price_value">${Math.round(selectedProduct.price)*90}</span></span>
                <button id="Add_to_Cart">Add to Cart</button>
                <button id="Back_to_Home" onclick="window.location.href='./index.html'">Back to Home</button>
                <span id="Rating_value">Rating: <span class="normal">${selectedProduct.rating} &#9733;</span></span><br/>
                </div>
                <div id="Reviews_Container">Customer Reviews
                <hr>
                ${selectedProduct.reviews.map(review => `
                    <div id="ratings">${"❤️".repeat(review.rating)}${"🤍".repeat(5 - review.rating)}</div>
                    <p  class="normal_size" id="Comment">Comments:${review.comment}</p>
                    <p  class="normal_size" id="Reviewer_Name">-By${review.reviewerName}</p>
                `).join('')}
                </div>
            </div>
            </main>`
            document.getElementById("Add_to_Cart").addEventListener("click",function(){
                cart(selectedProduct)
            });
        }
        else{
            Productdetails.innerHTML = "<p>PRODUCT NOT FOUND....</P>"
        }
    }
    else{
        Productdetails.innerHTML = "<p>PRODUCT NOT FOUND....</P>"
    }    
})
function cart(product){
    let cartitems = JSON.parse(localStorage.getItem("cartitems")) || []
    cartitems.push(product)
    localStorage.setItem("cartitems",JSON.stringify(cartitems))
    alert("added to cart successfully!!!!")
}
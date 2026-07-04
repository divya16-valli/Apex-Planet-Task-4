const products = [

{
name:"HP Laptop",
category:"Laptop",
price:55000,
rating:"★★★★☆"
},

{
name:"Dell Laptop",
category:"Laptop",
price:65000,
rating:"★★★★★"
},

{
name:"iPhone 15",
category:"Phone",
price:80000,
rating:"★★★★★"
},

{
name:"Samsung Galaxy",
category:"Phone",
price:45000,
rating:"★★★★☆"
},

{
name:"Boat Headphones",
category:"Accessories",
price:2500,
rating:"★★★★☆"
},

{
name:"Wireless Mouse",
category:"Accessories",
price:1200,
rating:"★★★★☆"
}

];

const container=document.getElementById("productContainer");
const search=document.getElementById("search");
const category=document.getElementById("category");
const sort=document.getElementById("sort");

function display(data){

container.innerHTML="";

data.forEach(product=>{

container.innerHTML+=`

<div class="product-card">

<h3>${product.name}</h3>

<p><b>Category:</b> ${product.category}</p>

<p><b>Price:</b> ₹${product.price}</p>

<p>${product.rating}</p>

<button>Add to Cart</button>

</div>

`;

});

}

display(products);

search.addEventListener("keyup",filterProducts);
category.addEventListener("change",filterProducts);
sort.addEventListener("change",filterProducts);

function filterProducts(){

let filtered=[...products];

const text=search.value.toLowerCase();

filtered=filtered.filter(product=>

product.name.toLowerCase().includes(text)

);

if(category.value!="All"){

filtered=filtered.filter(product=>

product.category===category.value

);

}

if(sort.value=="low"){

filtered.sort((a,b)=>a.price-b.price);

}

else if(sort.value=="high"){

filtered.sort((a,b)=>b.price-a.price);

}

display(filtered);

}
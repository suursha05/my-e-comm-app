const products = [

  {
    id: 2,
    name: "Popcorn - machine",
    price: 50000,
    description: "Durable",
    image: "machine1.webp"
  },
  {
    id: 3,
    name: "Popcorn - machine",
    price: 12000,
    description: "Durable",
    image: "machine1.webp"
  },
  {
    id: 3,
    name: "Popcorn - machine",
    price: 12000,
    description: "Durable",
    image: "machine1.webp"
  },
  {
    id: 4,
    name: "Popcorn - machine",
    price: 17000,
    description: "Rechargable",
    image: "machine3.jpeg"
  },

 
  {
    id: 7,
    name: "Yellow Popcorn kernel",
    price: 6000,
    description: "Fresh",
    image: "kernel3.webp"
  },
  {
    id: 8,
    name: " Home Popcorn kernels",
    price: 1200,
    description: "Fresh",
    image: "kernel4.webp"
  },
  {
  id: 9,
  name: "carton package",
  price: 1200,
  description: "Strong",
  image: "packaging1.jpg" 
},
  {
    id: 10,
    name: "Cinima-Package",
    price: 1500,
    description: "medium",
    image: "packaging1.jpg"
  },
  {
    id: 11,
    name: "CInima Package",
    price: 1600,
    description: "Stronger",
    image: "packaging3.jpg"
  },
  {
    id: 12,
    name: "Transperent-Packaging",
    price: 1500,
    description: "Good",
    image: "packaging8.webp"
  },

  {
    id: 14,
    name: "Caramel-flavour",
    price: 2700,
    description: "Sweet treat",
    image: "flavour3.jpg"
  },
  {
    id: 14,
    name: "Caramel-flavour",
    price: 2700,
    description: "Sweet treat",
    image: "flavour3.jpg"
  },
  {
    id: 18,
    name: "Storage Bucket",
    price: 2000,
    description: "stainless",
    image: "storage2.png"
  },
  
  
  {
    id: 18,
    name: "Storage Bucket",
    price: 2000,
    description: "stainless",
    image: "storage2.png"
  },
  {
    id: 19,
    name: "Storage cans",
    price: 1200,
    description: "Rubber",
    image: "storage4.jpg"
  },
  {
    id: 20,
    name: "Storage-container",
    price: 1200,
    description: "Glass",
    image: "storage4.jpg"
  },

  
  {
    id: 22,
    name: "Butter-Popcorn",
    price: 1800,
    description: "Sweet buttery treat",
    image: "butter2.jpg"
  },
  {
    id: 23,
    name: "Cheese-Popcorn",
    price: 2000,
    description: "Spicy treat",
    image: "pop.jpg"
  },
  {
    id: 23,
    name: "Cheese-Popcorn",
    price: 2000,
    description: "Spicy treat",
    image: "pop.jpg"
  },
  {
    id: 23,
    name: "Cheese-Popcorn",
    price: 2000,
    description: "Spicy treat",
    image: "pop.jpg"
  },
 
];

let cart = JSON.parse(localStorage.getItem("cart")) || []; //convert from string to object

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart)); //saves to the local storage and convert to string
}


function renderProducts() {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = ""; //clears any thing inside the product incase of additon of new ones

  products.forEach(product => { 
    const card = document.createElement("div"); //creates a new div not visible yet
    card.className = "product-card"; //class name for that div

    card.innerHTML = `  
      <img src="${product.image}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <p><strong>₦${product.price}</strong></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productDiv.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  renderCart(); //refreshes the browser visually without reloading the page
}

function renderCart() {
  const cartDiv = document.getElementById("cart");
  const totalDiv = document.getElementById("total");

  cartDiv.innerHTML = "";
  let total = 0; //starts a ccounter

  cart.forEach((item, index) => {
    total += item.price;// adds + the exising product

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <span>${item.name} - ₦${item.price}</span>
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartDiv.appendChild(itemDiv);
  });

  totalDiv.textContent = `Total: ₦${total}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

renderProducts();
renderCart();

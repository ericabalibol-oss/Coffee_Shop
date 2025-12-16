// Products Array
const products = [
  { id: 1, name: "Espresso", price: 2.50, img: "images/espresso.jpg" },
  { id: 2, name: "Latte", price: 3.50, img: "images/latte.jpg" },
  { id: 3, name: "Cappuccino", price: 3.00, img: "images/cappuccino.jpg" },
  { id: 4, name: "Americano", price: 2.00, img: "images/americano.jpg" },
  { id: 5, name: "Mocha", price: 4.00, img: "images/mocha.jpg" },
  { id: 6, name: "Macchiato", price: 3.50, img: "images/macchiato.jpg" },
];

// Cart
let cart = [];

// DOM Elements
const productsContainer = document.getElementById("productsContainer");
const cartContainer = document.getElementById("cartContainer");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartModal = document.getElementById("cartModal");
const viewCartBtn = document.getElementById("viewCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const searchInput = document.getElementById("searchInput");

// Render Products
function renderProducts(filtered = products) {
  productsContainer.innerHTML = "";
  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productsContainer.appendChild(card);
    setTimeout(() => card.classList.add("visible"), 100);
  });
}

// Cart Functions
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const cartItem = cart.find(item => item.id === id);
  if(cartItem) cartItem.quantity++;
  else cart.push({...product, quantity:1});
  updateCartUI();
}

function updateCartUI() {
  cartContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `<span>${item.name} x ${item.quantity}</span>
                     <span>$${(item.price*item.quantity).toFixed(2)}
                     <button onclick="removeFromCart(${item.id})">Remove</button></span>`;
    cartContainer.appendChild(div);
  });
  cartCount.textContent = cart.reduce((acc,item)=>acc+item.quantity,0);
  cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

// Cart Modal
viewCartBtn.addEventListener("click", ()=> cartModal.classList.remove("hidden"));
closeCartBtn.addEventListener("click", ()=> cartModal.classList.add("hidden"));
checkoutBtn.addEventListener("click", ()=>{
  if(cart.length===0) alert("Cart is empty!");
  else {
    alert(`Checkout successful! Total: $${cartTotal.textContent}`);
    cart = [];
    updateCartUI();
    cartModal.classList.add("hidden");
  }
});

// Search
searchInput.addEventListener("input", (e)=>{
  const query = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
});

// Initial Render
renderProducts();
updateCartUI();

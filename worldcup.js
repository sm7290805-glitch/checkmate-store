// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= FILE LIST =================
let files = [
"62afb287a9242c2a7d83287eb0bb0edc.jpg",

"IMG-20251118-WA0152.jpg",
"IMG-20251209-WA0266.jpg",
"IMG-20251211-WA0093.jpg",

"IMG-20260109-WA0179(1).jpg",
"IMG-20260109-WA0180(1).jpg",
"IMG-20260109-WA0182(1).jpg",

"IMG-20260114-WA0032.jpg",
"IMG-20260114-WA0033.jpg",
"IMG-20260114-WA0035.jpg",
"IMG-20260114-WA0036.jpg",
"IMG-20260114-WA0038.jpg",
"IMG-20260114-WA0040.jpg",

"IMG-20260120-WA0072(1).jpg",
"IMG-20260120-WA0075(1).jpg",

"IMG-20260123-WA0045.jpg",

"IMG-20260124-WA0148.jpg",
"IMG-20260124-WA0149.jpg",
"IMG-20260124-WA0150.jpg",
"IMG-20260124-WA0151.jpg",
"IMG-20260124-WA0152.jpg",
"IMG-20260124-WA0153.jpg",
"IMG-20260124-WA0154.jpg",

"IMG-20260210-WA0304.jpg",

"IMG-20260213-WA0307.jpg",
"IMG-20260213-WA0309.jpg",
"IMG-20260213-WA0312.jpg",
"IMG-20260213-WA0334.jpg",
"IMG-20260213-WA0335.jpg",

"IMG-20260224-WA0199.jpg",
"IMG-20260224-WA0200.jpg",
"IMG-20260224-WA0203.jpg"
];

// ================= CREATE PRODUCTS =================
let products = files.map((file, i) => ({
  id: i + 1,
  name: file.replace(".jpg", "").replace(/[-_()]/g, " "),
  price: 1599,
  image: "images/worldcup/" + file
}));

// ================= LOAD PRODUCTS =================
function loadProducts() {
  let grid = document.getElementById("grid");

  products.forEach((p, i) => {
    grid.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <div class="info">
          <h4>${p.name}</h4>
          <p class="price">₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;

    setTimeout(() => {
      document.querySelectorAll(".card")[i].classList.add("show");
    }, i * 20);
  });
}

// ================= CART =================
function addToCart(id) {
  let product = products.find(p => p.id === id);

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  window.location = "cart.html";
}

// ================= NAV =================
function goCart() {
  window.location = "cart.html";
}

function updateCart() {
  let el = document.getElementById("cart-count");
  if (el) el.innerText = cart.length;
}

// ================= INIT =================
loadProducts();
updateCart();
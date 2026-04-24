// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= FILE LIST =================
let files = [
"IMG-20260205-WA0049.jpg","IMG-20260205-WA0050.jpg","IMG-20260205-WA0088.jpg",
"IMG-20260205-WA0089.jpg","IMG-20260205-WA0090.jpg","IMG-20260205-WA0091.jpg",
"IMG-20260205-WA0092.jpg","IMG-20260205-WA0093.jpg","IMG-20260205-WA0094.jpg",
"IMG-20260205-WA0099.jpg","IMG-20260205-WA0100.jpg","IMG-20260205-WA0101.jpg",
"IMG-20260205-WA0102.jpg","IMG-20260205-WA0103.jpg","IMG-20260205-WA0104.jpg",
"IMG-20260205-WA0106.jpg","IMG-20260205-WA0107.jpg","IMG-20260205-WA0108.jpg",
"IMG-20260205-WA0109.jpg","IMG-20260223-WA0222.jpg","IMG-20260223-WA0223.jpg",
"IMG-20260223-WA0224.jpg","IMG-20260223-WA0225.jpg","IMG-20260223-WA0226.jpg",
"IMG-20260223-WA0227.jpg","IMG-20260223-WA0228.jpg","IMG-20260223-WA0229.jpg",
"IMG-20260223-WA0230.jpg","IMG-20260223-WA0231.jpg","IMG-20260223-WA0232.jpg",
"IMG-20260223-WA0233.jpg","IMG-20260223-WA0234.jpg","IMG-20260313-WA0119.jpg",
"IMG-20260313-WA0120.jpg","IMG-20260313-WA0121.jpg","IMG-20260313-WA0122.jpg",
"IMG-20260313-WA0123.jpg","IMG-20260313-WA0124.jpg","IMG-20260313-WA0126.jpg",
"IMG-20260313-WA0127.jpg","IMG-20260313-WA0128.jpg","IMG-20260313-WA0129.jpg",
"IMG-20260313-WA0130.jpg","IMG-20260318-WA0069.jpg","IMG-20260318-WA0070.jpg",
"IMG-20260318-WA0071.jpg","IMG_20260302_000548.jpg","IMG_20260302_000558.jpg",
"IMG_20260302_000612.jpg","IMG_20260302_000625.jpg"
];

// ================= CREATE PRODUCTS =================
let products = files.map((file, i) => ({
  id: i + 1,
  name: file.replace(".jpg", "").replace(/[-_()]/g, " "),
  price: 2999,
  image: "images/Boots/" + file
}));

// ================= LOAD =================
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
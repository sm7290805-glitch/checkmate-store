// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= FILE LIST =================
let files = [
"IMG-20250613-WA0048.jpg","IMG-20250613-WA0061.jpg","IMG-20250624-WA0010.jpg",
"IMG-20250630-WA0102(1).jpg","IMG-20250630-WA0110.jpg","IMG-20250630-WA0111.jpg",
"IMG-20250721-WA0123.jpg","IMG-20250721-WA0125.jpg","IMG-20250810-WA0070(1).jpg",
"IMG-20250829-WA0058.jpg","IMG-20250829-WA0059.jpg","IMG-20250829-WA0063.jpg",
"IMG-20250829-WA0071.jpg","IMG-20250829-WA0073.jpg","IMG-20250829-WA0087.jpg",
"IMG-20250829-WA0090.jpg","IMG-20250829-WA0091.jpg","IMG-20250829-WA0093.jpg",
"IMG-20250829-WA0099.jpg","IMG-20250829-WA0104.jpg","IMG-20250829-WA0116.jpg",
"IMG-20250910-WA0004(1).jpg","IMG-20250910-WA0019.jpg","IMG-20250924-WA0049.jpg",
"IMG-20250924-WA0051.jpg","IMG-20251011-WA0018.jpg","IMG-20251011-WA0024(1).jpg",
"IMG-20251011-WA0025(1).jpg","IMG-20251127-WA0099.jpg","IMG-20251127-WA0107.jpg",
"IMG-20251127-WA0216.jpg","IMG-20251129-WA0224.jpg","IMG-20260101-WA0324.jpg",
"IMG-20260101-WA0327.jpg","IMG-20260101-WA0329.jpg","IMG-20260101-WA0330.jpg",
"IMG-20260101-WA0331.jpg","IMG-20260101-WA0332.jpg","IMG-20260101-WA0335.jpg",
"IMG-20260101-WA0337.jpg","IMG-20260101-WA0339.jpg","IMG-20260101-WA0341.jpg",
"IMG-20260101-WA0342.jpg","IMG-20260101-WA0344.jpg","IMG-20260101-WA0346.jpg",
"IMG-20260101-WA0348.jpg","IMG-20260101-WA0350.jpg","IMG-20260101-WA0354.jpg",
"IMG-20260101-WA0356.jpg","IMG-20260101-WA0358.jpg","IMG-20260101-WA0359.jpg",
"IMG-20260101-WA0365.jpg","IMG-20260101-WA0366.jpg","IMG-20260101-WA0367.jpg",
"IMG-20260101-WA0368.jpg","IMG-20260101-WA0369.jpg","IMG-20260101-WA0371.jpg",
"IMG-20260101-WA0372.jpg","IMG-20260101-WA0373.jpg","IMG-20260101-WA0374.jpg",
"IMG-20260101-WA0375.jpg","IMG-20260101-WA0376.jpg","IMG-20260101-WA0377.jpg",
"IMG-20260101-WA0378.jpg","IMG-20260101-WA0379.jpg","IMG-20260101-WA0380.jpg",
"IMG-20260101-WA0388.jpg","IMG-20260101-WA0389.jpg","IMG-20260101-WA0390.jpg",
"IMG-20260101-WA0392.jpg","IMG-20260106-WA0172.jpg","IMG-20260109-WA0185.jpg",
"IMG-20260109-WA0188.jpg","IMG-20260109-WA0190.jpg","IMG-20260109-WA0195.jpg",
"IMG-20260109-WA0198.jpg","IMG-20260109-WA0250.jpg","IMG-20260109-WA0251.jpg",
"IMG-20260123-WA0041.jpg","IMG-20260123-WA0043.jpg","IMG-20260201-WA0332.jpg",
"IMG-20260201-WA0334.jpg","IMG-20260202-WA0356.jpg","IMG-20260202-WA0357(1).jpg",
"IMG-20260202-WA0358.jpg","IMG-20260202-WA0359.jpg","IMG-20260202-WA0360(1).jpg",
"IMG-20260202-WA0361.jpg","IMG-20260202-WA0362.jpg","IMG-20260202-WA0363.jpg",
"IMG-20260202-WA0364.jpg","IMG-20260202-WA0365.jpg","IMG-20260202-WA0366.jpg",
"IMG-20260202-WA0367.jpg","IMG-20260202-WA0368.jpg","IMG-20260202-WA0369.jpg",
"IMG-20260202-WA0370.jpg","IMG-20260202-WA0371.jpg","IMG-20260202-WA0372.jpg",
"IMG-20260202-WA0373.jpg","IMG-20260202-WA0374.jpg","IMG-20260202-WA0375.jpg",
"IMG-20260202-WA0376.jpg","IMG-20260202-WA0377.jpg","IMG-20260202-WA0378.jpg",
"IMG-20260213-WA0311.jpg","IMG-20260224-WA0207.jpg","IMG-20260228-WA0015.jpg"
];

// ================= PRODUCTS =================
let products = files.map((file, i) => ({
  id: i + 1,
  name: file.replace(".jpg","").replace(/[-_()]/g," "),
  price: 1499,
  image: "images/jersey/" + file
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
    }, i * 15);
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
// ================= FILE LIST =================
let files = [
"IMG-20241224-WA0153.jpg",
"IMG-20250517-WA0137.jpg","IMG-20250517-WA0138.jpg",
"IMG-20250602-WA0037.jpg","IMG-20250602-WA0042.jpg",
"IMG-20250605-WA0098.jpg",
"IMG-20250612-WA0058.jpg","IMG-20250612-WA0061.jpg",
"IMG-20250612-WA0063.jpg","IMG-20250612-WA0064.jpg",
"IMG-20250612-WA0067.jpg",
"IMG-20250613-WA0035.jpg",
"IMG-20250627-WA0075.jpg",
"IMG-20250710-WA0119.jpg",
"IMG-20250813-WA0088(1).jpg","IMG-20250813-WA0088.jpg",
"IMG-20251020-WA0004.jpg","IMG-20251020-WA0013.jpg",
"IMG-20251020-WA0023.jpg","IMG-20251020-WA0024.jpg",
"IMG-20251020-WA0026.jpg",
"IMG-20251111-WA0060.jpg","IMG-20251111-WA0063.jpg",
"IMG-20251129-WA0203.jpg","IMG-20251129-WA0208.jpg",
"IMG-20251129-WA0213.jpg","IMG-20251129-WA0217.jpg",
"IMG-20251205-WA0002.jpg","IMG-20251205-WA0004.jpg",
"IMG-20251205-WA0007.jpg",
"IMG-20251211-WA0088.jpg","IMG-20251211-WA0089.jpg",
"IMG-20251211-WA0090.jpg","IMG-20251211-WA0091.jpg",
"IMG-20251211-WA0095.jpg",
"IMG-20251224-WA0209.jpg",
"IMG-20251229-WA0068.jpg","IMG-20251229-WA0069.jpg",
"IMG-20251229-WA0109.jpg",
"IMG-20251230-WA0012.jpg",
"IMG-20260122-WA0111.jpg","IMG-20260122-WA0112.jpg",
"IMG-20260122-WA0114.jpg","IMG-20260122-WA0115.jpg",
"IMG-20260122-WA0116.jpg","IMG-20260122-WA0117.jpg",
"IMG-20260122-WA0119.jpg",
"IMG-20260122-WA0120(1).jpg","IMG-20260122-WA0120.jpg",
"IMG-20260122-WA0121.jpg","IMG-20260122-WA0122(1).jpg",
"IMG-20260122-WA0123.jpg","IMG-20260122-WA0125.jpg",
"IMG-20260122-WA0126.jpg","IMG-20260122-WA0127.jpg",
"IMG-20260122-WA0128.jpg","IMG-20260122-WA0129.jpg",
"IMG-20260122-WA0130(1).jpg","IMG-20260122-WA0130.jpg",
"IMG-20260122-WA0131.jpg","IMG-20260122-WA0132.jpg",
"IMG-20260122-WA0133.jpg","IMG-20260122-WA0134.jpg",
"IMG-20260122-WA0136.jpg","IMG-20260122-WA0137.jpg",
"IMG-20260122-WA0138.jpg",
"IMG-20260122-WA0222.jpg","IMG-20260122-WA0223.jpg",
"IMG-20260122-WA0224.jpg","IMG-20260122-WA0225.jpg",
"IMG-20260122-WA0226.jpg","IMG-20260122-WA0227.jpg",
"IMG-20260204-WA0180.jpg","IMG-20260204-WA0182.jpg",
"IMG-20260204-WA0183.jpg","IMG-20260204-WA0186.jpg",
"IMG-20260205-WA0177.jpg",
"IMG-20260216-WA0260.jpg",
"IMG-20260223-WA0555.jpg","IMG-20260223-WA0556.jpg",
"IMG-20260223-WA0557.jpg","IMG-20260223-WA0558.jpg",
"IMG-20260223-WA0559.jpg","IMG-20260223-WA0560.jpg",
"IMG-20260223-WA0561.jpg","IMG-20260223-WA0562.jpg",
"IMG-20260223-WA0563.jpg","IMG-20260223-WA0564.jpg",
"IMG-20260223-WA0565.jpg","IMG-20260223-WA0566.jpg",
"IMG-20260223-WA0567.jpg","IMG-20260223-WA0568.jpg",
"IMG-20260223-WA0569.jpg","IMG-20260223-WA0570.jpg"
];

// ================= PRODUCTS =================
let fanProducts = files.map((file, i) => ({
  id: i + 1,
  name: file.replace(".jpg","").replace(/[-_()]/g," "),
  price: 999,
  image: "images/Fanversion/" + file
}));

// ================= LOAD PRODUCTS =================
function loadProducts() {
  let grid = document.getElementById("grid");
  if (!grid) return;

  grid.innerHTML = "";

  fanProducts.forEach((p, i) => {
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
    }, i * 10);
  });
}

// ================= ADD TO CART =================
function addToCart(id) {
  let product = fanProducts.find(p => p.id === id);

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}

// ================= NAV =================
function goCart() {
  window.location = "cart.html";
}

// ================= CART COUNT =================
function updateCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let el = document.getElementById("cart-count");
  if (el) el.innerText = cart.length;
}

// ================= INIT =================
loadProducts();
updateCart();
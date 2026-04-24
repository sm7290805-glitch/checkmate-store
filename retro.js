// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= FILE LIST =================
let files = [
"IMG-20241206-WA0035.jpg","IMG-20241206-WA0052.jpg","IMG-20241206-WA0057.jpg",
"IMG-20250114-WA0073.jpg","IMG-20250508-WA0183.jpg","IMG-20250508-WA0187.jpg",
"IMG-20250604-WA0055.jpg","IMG-20250701-WA0037.jpg","IMG-20250701-WA0038(1).jpg",
"IMG-20250701-WA0039(1).jpg","IMG-20251118-WA0268.jpg","IMG-20251118-WA0269.jpg",
"IMG-20251118-WA0271.jpg","IMG-20251118-WA0274(1).jpg","IMG-20251118-WA0274.jpg",
"IMG-20251127-WA0409.jpg","IMG-20251127-WA0423.jpg","IMG-20251127-WA0453.jpg",
"IMG-20251127-WA0478.jpg","IMG-20251201-WA0019.jpg","IMG-20251201-WA0020.jpg",
"IMG-20251201-WA0021.jpg","IMG-20251201-WA0022.jpg","IMG-20251201-WA0023.jpg",
"IMG-20251201-WA0024.jpg","IMG-20251201-WA0025.jpg","IMG-20251201-WA0027.jpg",
"IMG-20251201-WA0028.jpg","IMG-20251201-WA0029.jpg","IMG-20251201-WA0030.jpg",
"IMG-20251201-WA0032.jpg","IMG-20251201-WA0033.jpg","IMG-20251201-WA0034.jpg",
"IMG-20251201-WA0035.jpg","IMG-20251201-WA0036.jpg","IMG-20251201-WA0037.jpg",
"IMG-20251201-WA0038.jpg","IMG-20251201-WA0040.jpg","IMG-20251201-WA0041.jpg",
"IMG-20251201-WA0042.jpg","IMG-20251201-WA0043.jpg","IMG-20251201-WA0044.jpg",
"IMG-20251201-WA0045.jpg","IMG-20251201-WA0046.jpg","IMG-20251201-WA0047.jpg",
"IMG-20251201-WA0048.jpg","IMG-20251201-WA0049.jpg","IMG-20251201-WA0050(1).jpg",
"IMG-20251201-WA0052.jpg","IMG-20251201-WA0053.jpg","IMG-20251201-WA0054.jpg",
"IMG-20251201-WA0055.jpg","IMG-20251201-WA0056.jpg","IMG-20251201-WA0057.jpg",
"IMG-20251201-WA0058.jpg","IMG-20251201-WA0060.jpg","IMG-20251201-WA0061.jpg",
"IMG-20251201-WA0062.jpg","IMG-20251201-WA0063.jpg","IMG-20251201-WA0064.jpg",
"IMG-20251201-WA0065.jpg","IMG-20251201-WA0066(1).jpg","IMG-20251201-WA0067.jpg",
"IMG-20251201-WA0068(1).jpg","IMG-20251201-WA0069.jpg","IMG-20251201-WA0070.jpg",
"IMG-20251227-WA0003(1).jpg","IMG-20251227-WA0005(1).jpg","IMG-20251227-WA0006(1).jpg",
"IMG-20260104-WA0074.jpg","IMG-20260104-WA0075.jpg","IMG-20260104-WA0077.jpg",
"IMG-20260104-WA0085.jpg","IMG-20260104-WA0087.jpg","IMG-20260104-WA0088.jpg",
"IMG-20260104-WA0090.jpg","IMG-20260104-WA0091.jpg","IMG-20260104-WA0092.jpg",
"IMG-20260104-WA0093.jpg","IMG-20260104-WA0094.jpg","IMG-20260104-WA0095.jpg",
"IMG-20260104-WA0096.jpg","IMG-20260104-WA0097.jpg","IMG-20260104-WA0098.jpg",
"IMG-20260104-WA0099.jpg","IMG-20260104-WA0100.jpg","IMG-20260104-WA0101.jpg",
"IMG-20260104-WA0102.jpg","IMG-20260104-WA0103.jpg","IMG-20260104-WA0105.jpg",
"IMG-20260104-WA0106.jpg","IMG-20260104-WA0107.jpg","IMG-20260104-WA0108.jpg",
"IMG-20260104-WA0109.jpg","IMG-20260104-WA0110.jpg","IMG-20260104-WA0115.jpg",
"IMG-20260104-WA0118.jpg","IMG-20260104-WA0120.jpg","IMG-20260104-WA0122.jpg",
"IMG-20260104-WA0123.jpg","IMG-20260112-WA0053.jpg","IMG-20260112-WA0056(1).jpg",
"IMG-20260112-WA0057(1).jpg","IMG-20260112-WA0058(1).jpg","IMG-20260114-WA0095.jpg",
"IMG-20260114-WA0096.jpg","IMG-20260114-WA0097.jpg","IMG-20260114-WA0098.jpg",
"IMG-20260114-WA0099.jpg","IMG-20260114-WA0100.jpg","IMG-20260114-WA0101.jpg",
"IMG-20260114-WA0102.jpg","IMG-20260114-WA0103.jpg","IMG-20260225-WA0466.jpg",
"IMG-20260225-WA0468.jpg","IMG-20260225-WA0470.jpg","IMG-20260225-WA0476.jpg",
"IMG-20260225-WA0479.jpg","IMG-20260225-WA0480.jpg","IMG-20260225-WA0481.jpg",
"IMG-20260225-WA0482.jpg","IMG-20260225-WA0483.jpg","IMG-20260225-WA0486.jpg",
"IMG-20260225-WA0491.jpg","IMG-20260225-WA0496.jpg","IMG-20260225-WA0497.jpg",
"IMG-20260225-WA0499.jpg","IMG-20260225-WA0500.jpg","IMG-20260225-WA0502.jpg",
"IMG-20260225-WA0509.jpg","IMG-20260225-WA0511.jpg","IMG-20260225-WA0513.jpg",
"IMG-20260226-WA0111.jpg","IMG-20260226-WA0112.jpg",
"p1.jpg","p2.jpg","p3.jpg","p4.jpg"
];

// ================= CREATE PRODUCTS =================
let products = files.map((file, i) => ({
  id: i + 1,
  name: file.replace(".jpg", "").replace(/[-_()]/g, " "),
  price: 1499,
  image: "images/retro/" + file
}));

// ================= LOAD PRODUCTS =================
function loadProducts() {
  let grid = document.getElementById("grid");
  if (!grid) return;

  grid.innerHTML = ""; // ✅ clear before load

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

// ================= ADD TO CART =================
function addToCart(id) {
  let product = products.find(p => p.id === id);

  cart.push(product); // ✅ full object
  localStorage.setItem("cart", JSON.stringify(cart));

  window.location = "cart.html";
}

// ================= UPDATE CART COUNT =================
function updateCartCount() {
  let el = document.getElementById("cart-count");
  if (el) el.innerText = cart.length;
}

// ================= INIT =================
loadProducts();
updateCartCount();
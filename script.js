// ================= DATA =================
let products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: 1,
    name: "Barcelona Retro Jersey",
    price: 1499,
    category: "retro",
    image: "images/Hero/barca.jpg", // ✅ FIXED PATH
    stock: 5
  },
  {
    id: 2,
    name: "Football Boots",
    price: 2999,
    category: "boots",
    image: "images/Boots/IMG-20260205-WA0049.jpg", // ✅ FIXED PATH
    stock: 3
  }
];

// Save only once (avoid overwrite issue)
if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(products));
}

// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= LOAD PRODUCTS =================
function loadProducts(filter = "") {
  let container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";

  products.forEach(p => {

    if (filter && p.category !== filter) return;

    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>

        <p class="${p.stock > 0 ? "in" : "out"}">
          ${p.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        <button onclick="addToCart(${p.id})" ${p.stock == 0 ? "disabled" : ""}>
          Add to Cart
        </button>
      </div>
    `;
  });

  updateCartCount();
}

// ================= ADD TO CART =================
function addToCart(id) {
  let product = products.find(p => p.id === id);

  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
  goCart();
}

// ================= CART COUNT =================
function updateCartCount() {
  let el = document.getElementById("cart-count");
  if (el) el.innerText = cart.length;
}

// ================= NAVIGATION =================
function goCart() {
  window.location = "cart.html";
}

// ================= LOAD CART =================
function loadCart() {
  let container = document.getElementById("cart-items");
  let totalEl = document.getElementById("cart-total");

  if (!container) return;

  container.innerHTML = "";
  let total = 0;

  cart.forEach((p, index) => {
    if (!p) return;

    total += Number(p.price);

    container.innerHTML += `
      <div class="cart-item">
        <img src="${p.image}">
        
        <div class="cart-info">
          <h4>${p.name}</h4>
          <p>₹${p.price}</p>
        </div>

        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  if (totalEl) totalEl.innerText = total;
}

// ================= REMOVE ITEM =================
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// ================= CHECKOUT =================
function goCheckout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  window.location = "checkout.html";
}

// ================= SEND ORDER =================
function sendOrder() {
  let name = getVal("name");
  let address = getVal("address");
  let landmark = getVal("landmark");
  let district = getVal("district");
  let post = getVal("post");
  let pincode = getVal("pincode");
  let phone = getVal("phone");
  let altphone = getVal("altphone");

  if (!name || !address || !phone || !pincode) {
    alert("Please fill all required fields!");
    return;
  }

  let msg = `Name :- ${name}
Address :- ${address}
Landmark :- ${landmark}
District :- ${district}
Post office :- ${post}
Pincode :- ${pincode}
Phone number :- ${phone}
Alternative No. :- ${altphone}

------------------------------

Product :-`;

  let total = 0;

  cart.forEach(p => {
    if (!p) return;

    msg += `\n${p.name} - ₹${p.price}`;
    total += Number(p.price);
  });

  msg += `

🟩Terms & Conditions -
1. Opening video required
2. Replacement only for damage/missing
3. No size replacement
4. Wrong item will be replaced

➡️ Delivery time: 15-20 Days
➡️ Tracking will be shared ❤️

Total :- ₹${total}

Payment Method - 8583025727 (Gpay / PhonePe)
(No Cash On Delivery)`;

  let url = "https://wa.me/918583025727?text=" + encodeURIComponent(msg);

  window.open(url, "_blank");
}

// ================= HELPERS =================
function getVal(id) {
  let el = document.getElementById(id);
  return el ? el.value : "";
}

// ================= SEARCH =================
function searchProduct() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

// ================= CATEGORY =================
function filterCategory(cat) {
  loadProducts(cat);
}

// ================= INIT =================
window.onload = () => {
  loadProducts();
  loadCart();
  updateCartCount();
};
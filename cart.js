let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {
  let container = document.getElementById("cart-items");
  let totalEl = document.getElementById("cart-total");

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    document.querySelector(".cart-page").style.display = "none";
    document.getElementById("empty-cart").style.display = "block";
    return;
  }

  let total = 0;

  cart.forEach((p, i) => {

    if (!p.qty) p.qty = 1;
    if (!p.size) p.size = "M";

    total += p.price * p.qty;

    container.innerHTML += `
      <div class="cart-item">

        <div class="cart-img-box">
          <img src="${p.image}" class="cart-img">
        </div>

        <div class="cart-info">
          <h4>${p.name}</h4>
          <p class="price">₹${p.price}</p>

          <!-- SIZE -->
          <p class="size">Size: 
            <select onchange="changeSize(${i}, this.value)">
              <option ${p.size=='S'?'selected':''}>S</option>
              <option ${p.size=='M'?'selected':''}>M</option>
              <option ${p.size=='L'?'selected':''}>L</option>
              <option ${p.size=='XL'?'selected':''}>XL</option>
            </select>
          </p>

          <!-- QTY -->
          <div class="qty-box">
            <button onclick="changeQty(${i}, -1)">−</button>
            <span>${p.qty}</span>
            <button onclick="changeQty(${i}, 1)">+</button>
          </div>

          <button class="remove-btn" onclick="removeItem(${i})">
            REMOVE
          </button>
        </div>

      </div>
    `;
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  totalEl.innerText = total;
  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("cart-count2").innerText = cart.length;
}

function changeQty(i, val) {
  cart[i].qty += val;
  if (cart[i].qty < 1) cart[i].qty = 1;
  loadCart();
}

function changeSize(i, size) {
  cart[i].size = size;
  loadCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  loadCart();
}

function goCheckout() {
  window.location = "checkout.html";
}

window.onload = loadCart;
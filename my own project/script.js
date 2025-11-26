loadCart();

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cartItems");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("totalPrice").innerText = "0";
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("border", "p-3", "mb-2", "rounded");

    div.innerHTML = `
      <h5>${item.name}</h5>
      <p>Price: ₹${item.price}</p>

      <div class="d-flex align-items-center">

        <button class="btn btn-danger btn-sm me-2 decrease"> - </button>

        <span><b>${item.quantity}</b></span>

        <button class="btn btn-success btn-sm ms-2 increase"> + </button>

        <button class="btn btn-warning btn-sm ms-4 remove">Remove</button>
      </div>
    `;

    div.querySelector(".increase").addEventListener("click", () => {
      item.quantity++;
      updateCart(cart);
    });

    div.querySelector(".decrease").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart = cart.filter(p => p.id !== item.id); // remove item
      }
      updateCart(cart);
    });

    div.querySelector(".remove").addEventListener("click", () => {
      cart = cart.filter(p => p.id !== item.id);
      updateCart(cart);
    });

    container.appendChild(div);
  });

  updateTotal(cart);
}

function updateCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function updateTotal(cart) {
  let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("totalPrice").innerText = total;
}
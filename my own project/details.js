let selectedId = localStorage.getItem("selectedProduct");

fetch("online order.json")
  .then(res => res.json())
  .then(products => {
    const product = products.find(p => p.id == selectedId);
    showDetails(product);
  });

function showDetails(product) {
  const box = document.getElementById("detailsBox");
  
  box.innerHTML = `
    <div class="card p-4">
      <img src="${product.image}" class="center img-fluid rounded mb-3"><br>
      <h4 clsss="center">${product.name}</h4>
      <h4 class="center">₹${product.price}</h4>

      <p class="center mt-3">${product.description}</p>

      <button class="center btn btn-dark" onclick="addToCart(${product.id})">
        Add To Cart
      </button>
    </div>
  `;
const card = box.querySelector(".card");
  card.querySelector(".btn").addEventListener("click", () => {
    addToCart(product.id); // pass id, not full object

    // Save selected product ID
    localStorage.setItem("selectedProduct", product.id);

    // Go to description page
    window.location.href = "order.html";
  });
}
function addToCart(id) {
  fetch("online order.json")
    .then(r => r.json())
    .then(list => {
      let product = list.find(p => p.id == id);
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      let ex = cart.find(i => i.id == product.id);
      if (ex) ex.quantity++;
      else cart.push({ ...product, quantity: 1 });

      localStorage.setItem("cart", JSON.stringify(cart));
    });
}
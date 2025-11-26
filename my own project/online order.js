let allProducts = [];
fetch('online order.json')
  .then(response => response.json())
  .then(products => {
    allProducts = products;
    displayProducts(allProducts);
  });
function displayProducts(products) {
  const container = document.getElementById("menuitems");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("col-md-3", "col-sm-6", "mb-4");

    card.innerHTML = `
      <div class="card p-3">
        <img src="${product.image}" class="img-fluid rounded" />
        <h5 class="mt-2">${product.name}</h5>
        <p>₹${product.price}</p>
        <button class="btn add-btn">Order Now</button>
      </div>
    `;
card.querySelector(".add-btn").addEventListener("click", () => {
  addToCart(product);

  // Save selected product ID
  localStorage.setItem("selectedProduct", product.id);

  // Go to description page
  window.location.href = "details.html";
});

    container.appendChild(card);
  });
}
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}
document.getElementById("searchBox").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(q)
  );
  displayProducts(filtered);
});
function viewDetails(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "details.html";
}


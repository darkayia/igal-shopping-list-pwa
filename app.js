// Tabs
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.onclick = () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  };
});

// Data
let products = JSON.parse(localStorage.getItem("products")) || [];
let shopping = JSON.parse(localStorage.getItem("shopping")) || [];

// Elements
const productInput = document.getElementById("productInput");
const addProductBtn = document.getElementById("addProductBtn");
const productsList = document.getElementById("productsList");
const shoppingList = document.getElementById("shoppingList");

// Save
function save() {
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("shopping", JSON.stringify(shopping));
}

// Hebrew sort
function sortHebrew(list) {
  return list.sort((a, b) => a.localeCompare(b, "he"));
}

// Render products tab
function renderProducts() {
  productsList.innerHTML = "";

  sortHebrew(products).forEach(product => {
    const li = document.createElement("li");

    const row = document.createElement("div");
    row.className = "product-row";

    const name = document.createElement("span");
    name.textContent = product;

    row.appendChild(name);

    // Checkmark if already added
    if (shopping.includes(product)) {
      const check = document.createElement("span");
      check.className = "check";
      check.textContent = "✔";
      row.appendChild(check);
    }

    // Add to shopping list
    row.onclick = () => {
      if (!shopping.includes(product)) {
        shopping.push(product);
        save();
        renderProducts();
        renderShopping();
      }
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "✕";

    deleteBtn.onclick = (e) => {
      e.stopPropagation(); // VERY important

      products = products.filter(p => p !== product);
      shopping = shopping.filter(s => s !== product);

      save();
      renderProducts();
      renderShopping();
    };

    li.appendChild(row);
    li.appendChild(deleteBtn);
    productsList.appendChild(li);
  });
}


// Render shopping tab
function renderShopping() {
  shoppingList.innerHTML = "";

  shopping.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${item}</span>
      <button class="delete">✕</button>
    `;

    li.querySelector(".delete").onclick = () => {
      shopping.splice(index, 1);
      save();
      renderProducts();
      renderShopping();
    };

    shoppingList.appendChild(li);
  });
}

// Add new product
addProductBtn.onclick = () => {
  const value = productInput.value.trim();
  if (!value || products.includes(value)) return;

  products.push(value);
  productInput.value = "";
  save();
  renderProducts();
};

// Initial render
renderProducts();
renderShopping();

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
let shopping = JSON.parse(localStorage.getItem("shopping")) || {};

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

// Render PRODUCTS tab
function renderProducts() {
  productsList.innerHTML = "";

  sortHebrew(products).forEach(product => {
    const li = document.createElement("li");

    const row = document.createElement("div");
    row.className = "product-row";

    const name = document.createElement("span");
    name.textContent = product;

    // Quantity controls
    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";

    const qty = document.createElement("span");
    qty.className = "qty";
    qty.textContent = shopping[product] || 0;

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "−";

    minus.onclick = (e) => {
      e.stopPropagation();
      if (shopping[product] > 1) {
        shopping[product]--;
      } else {
        delete shopping[product];
      }
      save();
      renderProducts();
      renderShopping();
    };

    plus.onclick = (e) => {
      e.stopPropagation();
      shopping[product] = (shopping[product] || 0) + 1;
      save();
      renderProducts();
      renderShopping();
    };

    //controls.append(plus, qty, minus);
    // row.append(name, controls);
    const currentQty = shopping[product] || 0;

    // Clicking the product name adds 1 if collapsed
    name.onclick = (e) => {
    e.stopPropagation();
    if (currentQty === 0) {
        shopping[product] = 1;
        save();
        renderProducts();
        renderShopping();
    }
    };

    row.append(name);

    // Only show quantity controls if qty > 0
    if (currentQty > 0) {
    controls.append(plus, qty, minus);
    row.append(controls);
    }


    // Delete product completely
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "✕";

    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      products = products.filter(p => p !== product);
      delete shopping[product];
      save();
      renderProducts();
      renderShopping();
    };

    li.append(row, deleteBtn);
    productsList.appendChild(li);
  });
}

// Render SHOPPING tab
function renderShopping() {
  shoppingList.innerHTML = "";

  Object.entries(shopping).forEach(([product, qty]) => {
    const li = document.createElement("li");
    li.className = "shopping-item";

    // ❌ Delete button (left)
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "shopping-delete";
    deleteBtn.textContent = "✕";
    deleteBtn.onclick = () => {
      delete shopping[product];
      save();
      renderProducts();
      renderShopping();
    };

    // 🔢 Centered text
    const center = document.createElement("div");
    center.className = "shopping-center";
    center.textContent = `${qty} ${product}`;

    // ⚖ Spacer (balances delete button)
    const spacer = document.createElement("div");
    spacer.className = "shopping-spacer";

    li.append(deleteBtn, center, spacer);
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

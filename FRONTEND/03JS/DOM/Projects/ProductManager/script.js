const addBtn = document.getElementById("addBtn");
const viewBtn = document.getElementById("viewBtn");
const dashboardBtn = document.getElementById("dashboardBtn");
const addSection = document.getElementById("addSection");
const viewSection = document.getElementById("viewSection");
const dashboardSection = document.getElementById("dashboardSection");
const productForm = document.getElementById("productForm");
const productContainer = document.getElementById("productContainer");
const totalProducts = document.getElementById("totalProducts");
const totalValue = document.getElementById("totalValue");
const outStock = document.getElementById("outStock");

let products = [];
let editId = null;

const savedProducts = JSON.parse(localStorage.getItem("products"));

if (savedProducts) {
    products = savedProducts;
    displayProducts();
    updateDashboard();
}

function hideAllSections() {
    addSection.style.display = "none";
    viewSection.style.display = "none";
    dashboardSection.style.display = "none";
}

addBtn.addEventListener("click", () => {
    hideAllSections();
    addSection.style.display = "block";
});

viewBtn.addEventListener("click", () => {
    hideAllSections();
    viewSection.style.display = "block";
});

dashboardBtn.addEventListener("click", () => {
    hideAllSections();
    dashboardSection.style.display = "block";
});

productForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const product = {

        id: editId ? editId : Date.now(),

        name: document.getElementById("name").value,

        price: Number(document.getElementById("price").value),

        category: document.getElementById("category").value,

        stock: Number(document.getElementById("stock").value),

        image: document.getElementById("image").value

    };

    if (editId) {

        const index = products.findIndex((p) => p.id === editId);

        products[index] = product;

        editId = null;

        productForm.querySelector("button").textContent = "Add Product";

    } else {

        products.push(product);

    }

    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();

    updateDashboard();

    productForm.reset();

    alert("Product Saved Successfully!");

});

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach((product) => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">

            <h3>${product.name}</h3>

            <p><strong>Price:</strong> ₹${product.price}</p>

            <p><strong>Category:</strong> ${product.category}</p>

            <p><strong>Stock:</strong> ${product.stock}</p>

            <div class="actions">

                <button class="edit-btn">Edit</button>

                <button class="delete-btn">Delete</button>

            </div>

        </div>

        `;


        card.querySelector(".delete-btn").addEventListener("click", () => {

            products = products.filter((p) => p.id !== product.id);

            localStorage.setItem("products", JSON.stringify(products));

            displayProducts();

            updateDashboard();

        });


        card.querySelector(".edit-btn").addEventListener("click", () => {

            document.getElementById("name").value = product.name;

            document.getElementById("price").value = product.price;

            document.getElementById("category").value = product.category;

            document.getElementById("stock").value = product.stock;

            document.getElementById("image").value = product.image;

            editId = product.id;

            productForm.querySelector("button").textContent = "Update Product";

            hideAllSections();

            addSection.style.display = "block";

        });

        productContainer.appendChild(card);

    });

}


function updateDashboard() {

    totalProducts.textContent = products.length;

    let totalInventoryValue = 0;

    let outOfStock = 0;

    products.forEach((product) => {

        totalInventoryValue += product.price * product.stock;

        if (product.stock === 0) {

            outOfStock++;

        }

    });

    totalValue.textContent = "₹" + totalInventoryValue;

    outStock.textContent = outOfStock;

}

hideAllSections();

addSection.style.display = "block";
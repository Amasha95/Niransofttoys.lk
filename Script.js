
/* ==========================================
   NIRANSOFTTOYS.LK
   MAIN JAVASCRIPT FILE
   ========================================== */

// ==========================================
// 1. WHATSAPP BUSINESS SETTINGS
// ==========================================

// Replace with your actual WhatsApp number.
// Sri Lankan format: 94771234567

const WHATSAPP_NUMBER = "94771234567";

// ==========================================
// 2. PRODUCT DATABASE
// ==========================================

const products = [
    {
        id: 1,
        name: "Educational Building Blocks",
        category: "Educational",
        price: 2500,
        emoji: "🧩",
        description: "Creative building blocks for children's imagination."
    },
    {
        id: 2,
        name: "Cute Teddy Bear",
        category: "Soft Toys",
        price: 1800,
        emoji: "🧸",
        description: "A soft and cuddly friend for children."
    },
    {
        id: 3,
        name: "Toy Racing Car",
        category: "Vehicles",
        price: 1500,
        emoji: "🏎️",
        description: "Exciting racing fun for little drivers."
    },
    {
        id: 4,
        name: "Learning Puzzle",
        category: "Educational",
        price: 1200,
        emoji: "🧠",
        description: "Fun puzzles to develop problem-solving skills."
    },
    {
        id: 5,
        name: "Cute Bunny Plush",
        category: "Soft Toys",
        price: 2200,
        emoji: "🐰",
        description: "A lovely soft toy for your little one."
    },
    {
        id: 6,
        name: "Toy Train Set",
        category: "Vehicles",
        price: 3500,
        emoji: "🚂",
        description: "Enjoy exciting railway adventures."
    }
];

// ==========================================
// 3. SHOPPING CART
// ==========================================

let cart = [];

let currentCategory = "All";

// ==========================================
// 4. DISPLAY PRODUCTS
// ==========================================

function renderProducts() {

    const searchInput = document.getElementById("search");

    const productList = document.getElementById("product-list");

    if (!productList) return;

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;

    });

    if (filteredProducts.length === 0) {

        productList.innerHTML =
            "<p>No products found. Try another search.</p>";

        return;
    }

    productList.innerHTML = filteredProducts.map(product => `

        <div class="card">

            <div class="product-img">
                ${product.emoji}
            </div>

            <div class="card-content">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="price">
                    Rs. ${product.price.toLocaleString("en-LK")}
                </div>

                <button
                    class="btn"
                    onclick="addToCart(${product.id})">

                    Add to Cart +

                </button>

            </div>

        </div>

    `).join("");

}

// ==========================================
// 5. PRODUCT CATEGORY FILTER
// ==========================================

function filterCategory(category, button) {

    currentCategory = category;

    document.querySelectorAll(".category").forEach(item => {

        item.classList.remove("active");

    });

    if (button) {

        button.classList.add("active");

    }

    renderProducts();

}

// ==========================================
// 6. ADD PRODUCTS TO CART
// ==========================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {

        existingProduct.qty++;

    } else {

        cart.push({

            ...product,

            qty: 1

        });

    }

    updateCart();

}

// ==========================================
// 7. UPDATE SHOPPING CART
// ==========================================

function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    const totalItems = cart.reduce(
        (sum, product) => sum + product.qty,
        0
    );

    const totalPrice = cart.reduce(
        (sum, product) => sum + product.price * product.qty,
        0
    );

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

    if (cartItems) {

        if (cart.length === 0) {

            cartItems.textContent = "Your cart is empty.";

        } else {

            cartItems.innerHTML = cart.map(product => `

                <div class="cart-item">

                    <strong>${product.emoji} ${product.name}</strong>

                    <p>Quantity: ${product.qty}</p>

                    <p>
                        Rs. ${(product.price * product.qty)
                            .toLocaleString("en-LK")}
                    </p>

                    <button onclick="removeItem(${product.id})">
                        Remove
                    </button>

                </div>

            `).join("");

        }

    }

    if (cartTotal) {

        cartTotal.textContent =
            "Total: Rs. " + totalPrice.toLocaleString("en-LK");

    }

}

// ==========================================
// 8. REMOVE PRODUCT FROM CART
// ==========================================

function removeItem(id) {

    cart = cart.filter(product => product.id !== id);

    updateCart();

}

// ==========================================
// 9. SHOW / HIDE SHOPPING CART
// ==========================================

function toggleCart() {

    const cartPanel = document.getElementById("cart-panel");

    if (!cartPanel) return;

    cartPanel.style.display =
        cartPanel.style.display === "block"
            ? "none"
            : "block";

}

// ==========================================
// 10. WHATSAPP CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) {

        alert("Please add products to your cart first!");

        return;

    }

    const total = cart.reduce(
        (sum, product) => sum + product.price * product.qty,
        0
    );

    const orderDetails = cart.map(product => {

        return `${product.name} x ${product.qty} = Rs. ${
            (product.price * product.qty).toLocaleString("en-LK")
        }`;

    }).join("\n");

    const message = `Hello NiranSoftToys.lk!

I would like to place an order.

${orderDetails}

Total Amount: Rs. ${total.toLocaleString("en-LK")}

Please confirm my order.

Thank you!`;

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}

// ==========================================
// 11. CONTACT WHATSAPP BUTTON
// ==========================================

function setupContactButton() {

    const contactButton = document.getElementById("contact-btn");

    if (contactButton) {

        contactButton.href =
            "https://wa.me/" + WHATSAPP_NUMBER;

        contactButton.target = "_blank";

        contactButton.rel = "noopener noreferrer";

    }

}

// ==========================================
// 12. AUTOMATIC COPYRIGHT YEAR
// ==========================================

function setupCopyrightYear() {

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

}

// ==========================================
// 13. WEBSITE INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    renderProducts();

    updateCart();

    setupContactButton();

    setupCopyrightYear();

    console.log("NiranSoftToys.lk Website Loaded Successfully!");

});

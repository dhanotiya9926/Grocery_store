// FRESHMART GROCERY WEBSITE

// Replace with your shop WhatsApp number
// Example: 919876543210

const SHOP_WHATSAPP = "91XXXXXXXXXX";

const DELIVERY_FEE = 30;

const FREE_DELIVERY_ABOVE = 499;


// PRODUCT DATA

const products = [

    {
        id: 1,
        name: "Fresh Apples",
        category: "Fruits & Vegetables",
        unit: "1 kg",
        price: 160,
        emoji: "🍎"
    },

    {
        id: 2,
        name: "Banana",
        category: "Fruits & Vegetables",
        unit: "1 dozen",
        price: 60,
        emoji: "🍌"
    },

    {
        id: 3,
        name: "Tomatoes",
        category: "Fruits & Vegetables",
        unit: "1 kg",
        price: 35,
        emoji: "🍅"
    },

    {
        id: 4,
        name: "Potatoes",
        category: "Fruits & Vegetables",
        unit: "1 kg",
        price: 30,
        emoji: "🥔"
    },

    {
        id: 5,
        name: "Full Cream Milk",
        category: "Dairy",
        unit: "1 litre",
        price: 68,
        emoji: "🥛"
    },

    {
        id: 6,
        name: "Butter",
        category: "Dairy",
        unit: "100 g",
        price: 58,
        emoji: "🧈"
    },

    {
        id: 7,
        name: "Paneer",
        category: "Dairy",
        unit: "200 g",
        price: 90,
        emoji: "🧀"
    },

    {
        id: 8,
        name: "Basmati Rice",
        category: "Staples",
        unit: "1 kg",
        price: 95,
        emoji: "🍚"
    },

    {
        id: 9,
        name: "Wheat Atta",
        category: "Staples",
        unit: "5 kg",
        price: 220,
        emoji: "🌾"
    },

    {
        id: 10,
        name: "Toor Dal",
        category: "Staples",
        unit: "1 kg",
        price: 145,
        emoji: "🫘"
    },

    {
        id: 11,
        name: "Cooking Oil",
        category: "Staples",
        unit: "1 litre",
        price: 145,
        emoji: "🫗"
    },

    {
        id: 12,
        name: "Potato Chips",
        category: "Snacks",
        unit: "Pack",
        price: 20,
        emoji: "🍟"
    },

    {
        id: 13,
        name: "Biscuits",
        category: "Snacks",
        unit: "Pack",
        price: 30,
        emoji: "🍪"
    },

    {
        id: 14,
        name: "Orange Juice",
        category: "Beverages",
        unit: "1 litre",
        price: 110,
        emoji: "🧃"
    },

    {
        id: 15,
        name: "Tea",
        category: "Beverages",
        unit: "250 g",
        price: 125,
        emoji: "🍵"
    },

    {
        id: 16,
        name: "Dishwash Liquid",
        category: "Household",
        unit: "500 ml",
        price: 99,
        emoji: "🧴"
    },

    {
        id: 17,
        name: "Laundry Detergent",
        category: "Household",
        unit: "1 kg",
        price: 115,
        emoji: "🧼"
    },

    {
        id: 18,
        name: "Toilet Tissue",
        category: "Household",
        unit: "Pack",
        price: 55,
        emoji: "🧻"
    }

];


// CART

let cart = JSON.parse(
    localStorage.getItem("freshmart-cart") || "{}"
);

let activeCategory = "All";

const productGrid =
    document.getElementById("productGrid");

const searchInput =
    document.getElementById("searchInput");


// FORMAT PRICE

function money(amount) {

    return "₹" + amount.toLocaleString("en-IN");

}


// SAVE CART

function saveCart() {

    localStorage.setItem(
        "freshmart-cart",
        JSON.stringify(cart)
    );

}


// DISPLAY PRODUCTS

function renderProducts() {

    const term = searchInput.value
        .trim()
        .toLowerCase();

    const filtered = products.filter(product => {

        const categoryMatch =
            activeCategory === "All" ||
            product.category === activeCategory;

        const searchMatch =
            product.name.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term);

        return categoryMatch && searchMatch;

    });


    productGrid.innerHTML = filtered.length

        ? filtered.map(product => `

            <article class="product-card">

                <div class="product-visual">
                    ${product.emoji}
                </div>

                <h3>${product.name}</h3>

                <p class="product-meta">
                    ${product.unit}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${money(product.price)}
                    </span>

                    <button
                        class="add-btn"
                        data-add="${product.id}"
                    >
                        + Add
                    </button>

                </div>

            </article>

        `).join("")

        : "<p>No products found.</p>";


    productGrid.querySelectorAll("[data-add]")
        .forEach(button => {

            button.addEventListener("click", () => {

                addToCart(Number(button.dataset.add));

            });

        });

}


// ADD TO CART

function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    renderCart();

    showToast("Product added to cart");

}


// CHANGE QUANTITY

function changeQuantity(id, change) {

    cart[id] = (cart[id] || 0) + change;

    if (cart[id] <= 0) {

        delete cart[id];

    }

    saveCart();

    renderCart();

}


// CALCULATE TOTAL

function getTotals() {

    const subtotal = products.reduce(

        (sum, product) => {

            return sum +
                product.price * (cart[product.id] || 0);

        },

        0

    );


    const count = Object.values(cart).reduce(

        (sum, qty) => sum + qty,

        0

    );


    const delivery =

        subtotal === 0 ||
        subtotal >= FREE_DELIVERY_ABOVE

            ? 0

            : DELIVERY_FEE;


    return {

        subtotal,

        delivery,

        total: subtotal + delivery,

        count

    };

}


// DISPLAY CART

function renderCart() {

    const cartItems =
        document.getElementById("cartItems");

    const selected = products.filter(
        product => cart[product.id]
    );

    const totals = getTotals();


    document.getElementById("cartCount").textContent =
        totals.count;


    document.getElementById("cartItemsLabel").textContent =
        `${totals.count} items`;


    document.getElementById("subtotal").textContent =
        money(totals.subtotal);


    document.getElementById("deliveryFee").textContent =

        totals.delivery === 0 && totals.subtotal > 0

            ? "FREE"

            : money(totals.delivery);


    document.getElementById("total").textContent =
        money(totals.total);


    document.getElementById("checkoutBtn").disabled =
        totals.count === 0;


    if (!selected.length) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        return;

    }


    cartItems.innerHTML = selected.map(product => `

        <div class="cart-row">

            <div>

                <h4>
                    ${product.emoji}
                    ${product.name}
                </h4>

                <small>
                    ${money(product.price)}
                </small>

            </div>


            <div class="qty">

                <button
                    data-change="${product.id}"
                    data-delta="-1"
                >
                    −
                </button>

                <span>
                    ${cart[product.id]}
                </span>

                <button
                    data-change="${product.id}"
                    data-delta="1"
                >
                    +
                </button>

            </div>

        </div>

    `).join("");


    cartItems.querySelectorAll("[data-change]")
        .forEach(button => {

            button.addEventListener("click", () => {

                changeQuantity(

                    Number(button.dataset.change),

                    Number(button.dataset.delta)

                );

            });

        });

}


// TOAST MESSAGE

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 1800);

}


// CATEGORY FILTER

document.getElementById("categories")
    .addEventListener("click", event => {

        const button =
            event.target.closest("[data-category]");

        if (!button) return;

        activeCategory = button.dataset.category;

        document.querySelectorAll(".category")
            .forEach(category => {

                category.classList.toggle(
                    "active",
                    category === button
                );

            });

        renderProducts();

    });


// SEARCH

searchInput.addEventListener(
    "input",
    renderProducts
);


// CART BUTTON

document.getElementById("cartTop")
    .addEventListener("click", () => {

        document.getElementById("cartPanel")
            .scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

    });


// CHECKOUT BUTTON

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        document.getElementById("checkout")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


// PLACE ORDER

document.getElementById("checkoutForm")
    .addEventListener("submit", event => {

        event.preventDefault();


        if (Object.keys(cart).length === 0) {

            showToast("Your cart is empty");

            return;

        }


        if (SHOP_WHATSAPP.includes("X")) {

            alert(
                "Please add your shop WhatsApp number in script.js"
            );

            return;

        }


        const name =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const address =
            document.getElementById("customerAddress").value.trim();

        const city =
            document.getElementById("customerCity").value.trim();

        const pin =
            document.getElementById("customerPin").value.trim();

        const instructions =
            document.getElementById("instructions").value.trim()
            || "None";

        const payment =
            document.querySelector(
                'input[name="payment"]:checked'
            ).value;


        const totals = getTotals();


        const orderLines = products

            .filter(product => cart[product.id])

            .map(product =>

                `${product.name} x ${cart[product.id]} = ${
                    money(product.price * cart[product.id])
                }`

            )

            .join("\n");


        const orderMessage = `

NEW GROCERY ORDER - FRESHMART

Customer: ${name}

Phone: ${phone}

Address: ${address}, ${city} - ${pin}

Delivery Instructions: ${instructions}


ORDER ITEMS:

${orderLines}


Subtotal: ${money(totals.subtotal)}

Delivery: ${money(totals.delivery)}

TOTAL: ${money(totals.total)}

Payment Method: ${payment}


Please confirm my order.

`;


        const whatsappUrl =

            `https://wa.me/${SHOP_WHATSAPP}?text=${
                encodeURIComponent(orderMessage)
            }`;


        window.open(
            whatsappUrl,
            "_blank",
            "noopener,noreferrer"
        );

        showToast(
            "Order message prepared in WhatsApp. Press Send."
        );

    });


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// INITIALIZE WEBSITE

renderProducts();

renderCart();

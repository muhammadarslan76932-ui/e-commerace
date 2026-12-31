
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "Electronics",
        price: 4500,
        oldPrice: 5500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
        description: "Enjoy premium sound quality with comfortable wireless headphones."
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 6500,
        oldPrice: 8000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        description: "A stylish smartwatch with modern features and elegant design."
    },
    {
        id: 3,
        name: "Men Casual Sneakers",
        category: "Fashion",
        price: 3800,
        oldPrice: 4500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        description: "Comfortable and stylish sneakers for everyday use."
    },
    {
        id: 4,
        name: "Classic Leather Bag",
        category: "Fashion",
        price: 5200,
        oldPrice: 6500,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700",
        description: "Premium quality leather bag with a modern appearance."
    },
    {
        id: 5,
        name: "Modern Table Lamp",
        category: "Home",
        price: 2800,
        oldPrice: 3500,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
        description: "Beautiful table lamp for your bedroom and living room."
    },
    {
        id: 6,
        name: "Minimalist Chair",
        category: "Home",
        price: 8500,
        oldPrice: 10000,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
        description: "Modern and comfortable chair for your home or office."
    },
    {
        id: 7,
        name: "Premium Skin Care Set",
        category: "Beauty",
        price: 3200,
        oldPrice: 4000,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        description: "A complete skincare set for your daily skincare routine."
    },
    {
        id: 8,
        name: "Luxury Perfume",
        category: "Beauty",
        price: 4800,
        oldPrice: 6000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
        description: "A refreshing fragrance with a premium scent."
    },
    {
        id: 9,
        name: "Modern Smartphone",
        category: "Electronics",
        price: 45000,
        oldPrice: 50000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
        description: "A modern smartphone for entertainment and productivity."
    },
    {
        id: 10,
        name: "Sports Running Shoes",
        category: "Fashion",
        price: 4200,
        oldPrice: 5000,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700",
        description: "Lightweight sports shoes designed for daily activities."
    },
    {
        id: 11,
        name: "Decorative Plant Pot",
        category: "Home",
        price: 1500,
        oldPrice: 2000,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700",
        description: "Beautiful decorative plant pot for your home interior."
    },
    {
        id: 12,
        name: "Wireless Earbuds",
        category: "Electronics",
        price: 3500,
        oldPrice: 4200,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700",
        description: "Compact wireless earbuds with excellent audio quality."
    }
];


/* ==========================================
   2. LOCAL STORAGE
   ========================================== */

function getStorage(key, fallback = []) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch (error) {
        return fallback;
    }
}

let cart = getStorage("novaCart");
let wishlist = getStorage("novaWishlist");
let orders = getStorage("novaOrders");
let currentUser = getStorage("novaUser", null);

function saveData() {
    localStorage.setItem("novaCart", JSON.stringify(cart));
    localStorage.setItem("novaWishlist", JSON.stringify(wishlist));
    localStorage.setItem("novaOrders", JSON.stringify(orders));
    localStorage.setItem("novaUser", JSON.stringify(currentUser));
}


/* ==========================================
   3. HELPER FUNCTIONS
   ========================================== */

function money(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.novaToastTimer);

    window.novaToastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function updateCounters() {
    const cartCount = document.getElementById("cart-count");
    const wishlistCount = document.getElementById("wishlist-count");

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}


/* ==========================================
   4. PAGE NAVIGATION
   ========================================== */

function navigateTo(page) {
    const validPages = [
        "home",
        "about",
        "shop",
        "categories",
        "product-details",
        "wishlist",
        "cart",
        "checkout",
        "login",
        "account",
        "contact",
        "dashboard"
    ];

    if (!validPages.includes(page)) {
        page = "home";
    }

    const sections = document.querySelectorAll(".page");

    sections.forEach(section => {
        section.classList.remove("active-page");
    });

    const target = document.getElementById(page);

    if (target) {
        target.classList.add("active-page");
    }

    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + page
        );
    });

    if (page === "cart") renderCart();
    if (page === "wishlist") renderWishlist();
    if (page === "checkout") renderCheckout();
    if (page === "account") renderAccount();
    if (page === "dashboard") renderDashboard();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    const navbar = document.querySelector(".navbar-collapse");

    if (navbar && navbar.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbar).hide();
    }
}

function handleNavigation() {
    const hash = window.location.hash || "#home";

    const page = hash.substring(1).split("?")[0].split("/")[0];

    navigateTo(page);

    if (page === "product-details") {
        const query = hash.split("?")[1] || "";
        const params = new URLSearchParams(query);
        const id = params.get("id");

        if (id) renderProductDetails(id);
    }
}

window.addEventListener("hashchange", handleNavigation);


/* ==========================================
   5. PRODUCT CARD DESIGN
   ========================================== */

function productCard(product) {

    const isLiked = wishlist.includes(product.id);

    return `
        <div class="col-lg-3 col-md-4 col-6 mb-4">

            <div class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <h5>${escapeHTML(product.name)}</h5>

                    <div class="product-price">
                        ${money(product.price)}

                        <span class="old-price">
                            ${money(product.oldPrice)}
                        </span>
                    </div>

                    <div class="product-actions">

                        <button
                            class="add-cart"
                            onclick="addToCart(${product.id})"
                        >
                            <i class="bi bi-cart-plus"></i>
                            Add
                        </button>

                        <button
                            class="view-product"
                            onclick="openProduct(${product.id})"
                        >
                            View
                        </button>

                        <button
                            class="wishlist-btn ${isLiked ? "active" : ""}"
                            onclick="toggleWishlist(${product.id})"
                            aria-label="Toggle wishlist"
                        >
                            <i class="bi ${isLiked ? "bi-heart-fill" : "bi-heart"}"></i>
                        </button>

                    </div>

                </div>

            </div>

        </div>
    `;
}


/* ==========================================
   6. DISPLAY PRODUCTS
   ========================================== */

function renderProducts() {

    const featured = document.getElementById("featured-products");
    const shop = document.getElementById("shop-products");

    if (featured) {
        featured.innerHTML = products
            .slice(0, 8)
            .map(productCard)
            .join("");
    }

    if (shop) {
        shop.innerHTML = products
            .map(productCard)
            .join("");
    }

    renderCategories();
    renderHomeCategories();
}


/* ==========================================
   7. CATEGORIES
   ========================================== */

function renderCategories() {

    const container = document.getElementById("all-categories");

    if (!container) return;

    const categories = [
        {
            name: "Electronics",
            image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
        },
        {
            name: "Fashion",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
        },
        {
            name: "Home",
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"
        },
        {
            name: "Beauty",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
        }
    ];

    container.innerHTML = categories.map(category => `
        <div class="col-lg-3 col-md-6 col-6 mb-4">

            <div class="category-card"
                 onclick="filterCategory('${category.name}')">

                <img src="${category.image}"
                     alt="${category.name}"
                     loading="lazy">

                <h5>${category.name}</h5>

                <p>Explore Collection</p>

            </div>

        </div>
    `).join("");
}

function renderHomeCategories() {

    const container = document.getElementById("home-categories");

    if (!container) return;

    const categories = [
        "Electronics",
        "Fashion",
        "Home",
        "Beauty"
    ];

    container.innerHTML = categories.map(category => {

        const firstProduct = products.find(
            product => product.category === category
        );

        return `
            <div class="col-lg-3 col-md-6 col-6 mb-4">

                <div class="category-card"
                     onclick="filterCategory('${category}')">

                    <img
                        src="${firstProduct.image}"
                        alt="${category}"
                        loading="lazy"
                    >

                    <h5>${category}</h5>

                    <p>Shop Now <i class="bi bi-arrow-right"></i></p>

                </div>

            </div>
        `;

    }).join("");
}

function filterCategory(category) {

    const search = document.getElementById("product-search");
    const filters = document.getElementById("category-filters");

    if (search) search.value = "";

    if (filters) {
        filters.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.toggle(
                "active",
                button.textContent.trim().toLowerCase() === category.toLowerCase()
            );
        });
    }

    navigateTo("shop");

    const filtered = products.filter(
        product => product.category === category
    );

    displayShopProducts(filtered);
}


/* ==========================================
   8. SEARCH AND SORT
   ========================================== */

function displayShopProducts(list) {

    const container = document.getElementById("shop-products");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-search"></i>
                    <h4>No Products Found</h4>
                    <p>Try searching with another product name.</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(productCard).join("");
}

function filterProducts() {

    const search = document.getElementById("product-search");
    const sort = document.getElementById("sort-products");

    const query = search ? search.value.toLowerCase().trim() : "";
    const sortValue = sort ? sort.value : "default";

    let filtered = products.filter(product => {

        return (
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

    });

    if (sortValue === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayShopProducts(filtered);
}


/* ==========================================
   9. ADD TO CART
   ========================================== */

function addToCart(id) {

    const product = getProduct(id);

    if (!product) return;

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveData();
    updateCounters();

    showToast("Product added to cart!");
}

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== Number(id));

    saveData();
    updateCounters();

    renderCart();

    showToast("Product removed from cart!");
}

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === Number(id));

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveData();
    updateCounters();
    renderCart();
}


/* ==========================================
   10. RENDER CART
   ========================================== */

function calculateSubtotal() {

    return cart.reduce((total, item) => {

        const product = getProduct(item.id);

        return total + (
            product ? product.price * item.quantity : 0
        );

    }, 0);
}

function calculateShipping(subtotal) {

    return subtotal === 0 || subtotal >= 10000 ? 0 : 250;
}

function renderCart() {

    const container = document.getElementById("cart-content");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-cart-x"></i>
                <h4>Your Cart is Empty</h4>
                <p>Add some products to continue shopping.</p>

                <a href="#shop" class="btn btn-lime mt-3">
                    Start Shopping
                </a>
            </div>
        `;

        return;
    }

    const subtotal = calculateSubtotal();
    const shipping = calculateShipping(subtotal);
    const total = subtotal + shipping;

    container.innerHTML = `

        <div class="row">

            <div class="col-lg-8">

                ${cart.map(item => {

                    const product = getProduct(item.id);

                    if (!product) return "";

                    return `

                        <div class="cart-item">

                            <img
                                src="${escapeHTML(product.image)}"
                                alt="${escapeHTML(product.name)}"
                            >

                            <div class="flex-grow-1">

                                <h5>${escapeHTML(product.name)}</h5>

                                <p>${money(product.price)}</p>

                                <div class="quantity-control mt-2">

                                    <button
                                        onclick="changeQuantity(${item.id}, -1)"
                                    >−</button>

                                    <span>${item.quantity}</span>

                                    <button
                                        onclick="changeQuantity(${item.id}, 1)"
                                    >+</button>

                                </div>

                            </div>

                            <div class="text-end">

                                <strong>
                                    ${money(product.price * item.quantity)}
                                </strong>

                                <button
                                    class="btn btn-sm text-danger d-block mt-2"
                                    onclick="removeFromCart(${item.id})"
                                >
                                    <i class="bi bi-trash"></i> Remove
                                </button>

                            </div>

                        </div>

                    `;

                }).join("")}

            </div>

            <div class="col-lg-4">

                <div class="summary-box">

                    <h4>Order Summary</h4>

                    <div class="summary-row">
                        <span>Subtotal</span>
                        <strong>${money(subtotal)}</strong>
                    </div>

                    <div class="summary-row">
                        <span>Shipping</span>
                        <strong>${shipping === 0 ? "FREE" : money(shipping)}</strong>
                    </div>

                    <div class="summary-row summary-total">
                        <span>Total</span>
                        <strong>${money(total)}</strong>
                    </div>

                    <a href="#checkout"
                       class="btn btn-lime w-100 mt-3">
                        Proceed to Checkout
                    </a>

                </div>

            </div>

        </div>
    `;
}


/* ==========================================
   11. WISHLIST
   ========================================== */

function toggleWishlist(id) {

    id = Number(id);

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

        showToast("Removed from wishlist!");

    } else {

        wishlist.push(id);

        showToast("Added to wishlist!");

    }

    saveData();
    updateCounters();
    renderProducts();

    if (window.location.hash === "#wishlist") {
        renderWishlist();
    }
}

function renderWishlist() {

    const container = document.getElementById("wishlist-products");

    if (!container) return;

    const favoriteProducts = products.filter(
        product => wishlist.includes(product.id)
    );

    if (favoriteProducts.length === 0) {

        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-heart"></i>
                    <h4>Your Wishlist is Empty</h4>
                    <p>Save your favourite products here.</p>

                    <a href="#shop" class="btn btn-lime mt-3">
                        Explore Products
                    </a>
                </div>
            </div>
        `;

        return;
    }

    container.innerHTML = favoriteProducts.map(productCard).join("");
}


/* ==========================================
   12. PRODUCT DETAILS
   ========================================== */

function openProduct(id) {

    window.location.hash = `product-details?id=${id}`;

}

function renderProductDetails(id) {

    const container = document.getElementById("product-detail-content");

    if (!container) return;

    const product = getProduct(id);

    if (!product) {

        container.innerHTML = `
            <div class="empty-state">
                <h4>Product Not Found</h4>
                <a href="#shop" class="btn btn-lime">Back to Shop</a>
            </div>
        `;

        return;
    }

    container.innerHTML = `

        <div class="row align-items-center g-5">

            <div class="col-lg-6">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    class="w-100 rounded-4"
                    style="height:420px;object-fit:cover;"
                >

            </div>

            <div class="col-lg-6">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h2 class="mb-3">
                    ${escapeHTML(product.name)}
                </h2>

                <h3 class="product-price mb-3">
                    ${money(product.price)}

                    <span class="old-price">
                        ${money(product.oldPrice)}
                    </span>
                </h3>

                <p class="text-secondary mb-4">
                    ${escapeHTML(product.description)}
                </p>

                <p>
                    <strong>Availability:</strong>
                    <span class="text-success">In Stock</span>
                </p>

                <button
                    class="btn btn-lime mt-3"
                    onclick="addToCart(${product.id})"
                >
                    <i class="bi bi-cart-plus"></i>
                    Add to Cart
                </button>

                <button
                    class="btn btn-outline-dark mt-3"
                    onclick="toggleWishlist(${product.id})"
                >
                    <i class="bi bi-heart"></i>
                    Wishlist
                </button>

            </div>

        </div>
    `;
}


/* ==========================================
   13. CHECKOUT
   ========================================== */

function renderCheckout() {

    const container = document.getElementById("checkout-summary");

    if (!container) return;

    const subtotal = calculateSubtotal();
    const shipping = calculateShipping(subtotal);

    container.innerHTML = `

        <h5 class="mb-3">Your Order</h5>

        ${cart.map(item => {

            const product = getProduct(item.id);

            if (!product) return "";

            return `
                <div class="summary-row">

                    <span>
                        ${escapeHTML(product.name)}
                        × ${item.quantity}
                    </span>

                    <strong>
                        ${money(product.price * item.quantity)}
                    </strong>

                </div>
            `;

        }).join("")}

        <hr>

        <div class="summary-row">
            <span>Subtotal</span>
            <strong>${money(subtotal)}</strong>
        </div>

        <div class="summary-row">
            <span>Shipping</span>
            <strong>${shipping === 0 ? "FREE" : money(shipping)}</strong>
        </div>

        <div class="summary-row summary-total">
            <span>Total</span>
            <strong>${money(subtotal + shipping)}</strong>
        </div>
    `;
}

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        showToast("Your cart is empty!");
        navigateTo("shop");
        return;
    }

    const form = event.target;

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);

    const order = {

        id: "NM" + Date.now(),

        customer: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),

        payment: formData.get("payment"),

        items: [...cart],

        total: calculateSubtotal() +
               calculateShipping(calculateSubtotal()),

        status: "Pending",

        date: new Date().toLocaleDateString()

    };

    orders.push(order);

    cart = [];

    saveData();
    updateCounters();

    form.reset();

    alert(
        "Order placed successfully!\n\n" +
        "Order ID: " + order.id +
        "\nTotal: " + money(order.total)
    );

    navigateTo("account");
}


/* ==========================================
   14. LOGIN SYSTEM - DEMO
   ========================================== */

function loginUser(event) {

    event.preventDefault();

    const form = event.target;

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);

    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!email || password.length < 6) {

        showToast("Enter a valid email and password!");

        return;
    }

    currentUser = {
        name: email.split("@")[0],
        email: email
    };

    saveData();

    form.reset();

    showToast("Login successful!");

    navigateTo("account");
}

function logoutUser() {

    currentUser = null;

    saveData();

    showToast("You have logged out!");

    navigateTo("home");
}


/* ==========================================
   15. ACCOUNT PAGE
   ========================================== */

function renderAccount() {

    const container = document.getElementById("account-content");

    if (!container) return;

    if (!currentUser) {

        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-person-circle"></i>
                <h4>Please Login First</h4>

                <p>Login to see your account and orders.</p>

                <a href="#login" class="btn btn-lime mt-3">
                    Login Now
                </a>
            </div>
        `;

        return;
    }

    const userOrders = orders.filter(
        order => order.email === currentUser.email
    );

    container.innerHTML = `

        <div class="content-card mb-4">

            <h3>Welcome, ${escapeHTML(currentUser.name)}</h3>

            <p>
                Email: ${escapeHTML(currentUser.email)}
            </p>

            <button class="btn btn-dark-custom" onclick="logoutUser()">
                Logout
            </button>

        </div>

        <div class="content-card">

            <h4 class="mb-4">My Orders</h4>

            ${userOrders.length === 0
                ? "<p>You have not placed any orders yet.</p>"
                : userOrders.map(order => `

                    <div class="border-bottom py-3">

                        <strong>${escapeHTML(order.id)}</strong>

                        <p class="mb-1">
                            Total: ${money(order.total)}
                        </p>

                        <span class="status-pill">
                            ${escapeHTML(order.status)}
                        </span>

                    </div>

                `).join("")
            }

        </div>
    `;
}


/* ==========================================
   16. CONTACT FORM
   ========================================== */

function submitContact(event) {

    event.preventDefault();

    const form = event.target;

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    showToast("Thank you! Your message has been received.");

    form.reset();
}


/* ==========================================
   17. ADMIN DASHBOARD
   ========================================== */

function renderDashboard() {

    const container = document.getElementById("dashboard-content");

    if (!container) return;

    const totalRevenue = orders.reduce(
        (total, order) => total + order.total,
        0
    );

    const totalItems = orders.reduce(
        (total, order) => total + order.items.reduce(
            (sum, item) => sum + item.quantity,
            0
        ),
        0
    );

    container.innerHTML = `

        <h2 class="mb-4">Dashboard Overview</h2>

        <div class="row g-3 mb-4">

            <div class="col-md-6 col-xl-3">

                <div class="dashboard-stat">

                    <i class="bi bi-box-seam fs-3 text-success"></i>

                    <h3>${products.length}</h3>

                    <p>Total Products</p>

                </div>

            </div>

            <div class="col-md-6 col-xl-3">

                <div class="dashboard-stat">

                    <i class="bi bi-cart-check fs-3 text-success"></i>

                    <h3>${orders.length}</h3>

                    <p>Total Orders</p>

                </div>

            </div>

            <div class="col-md-6 col-xl-3">

                <div class="dashboard-stat">

                    <i class="bi bi-currency-rupee fs-3 text-success"></i>

                    <h3>${money(totalRevenue)}</h3>

                    <p>Total Demo Revenue</p>

                </div>

            </div>

            <div class="col-md-6 col-xl-3">

                <div class="dashboard-stat">

                    <i class="bi bi-bag-check fs-3 text-success"></i>

                    <h3>${totalItems}</h3>

                    <p>Products Sold</p>

                </div>

            </div>

        </div>

        <div class="content-card">

            <h4 class="mb-4">Recent Orders</h4>

            ${orders.length === 0

                ? "<p>No orders available yet.</p>"

                : `

                    <div class="table-responsive">

                        <table class="dashboard-table">

                            <thead>

                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                </tr>

                            </thead>

                            <tbody>

                                ${[...orders].reverse().map(order => `

                                    <tr>

                                        <td>
                                            ${escapeHTML(order.id)}
                                        </td>

                                        <td>
                                            ${escapeHTML(order.customer)}
                                        </td>

                                        <td>
                                            ${money(order.total)}
                                        </td>

                                        <td>
                                            <span class="status-pill">
                                                ${escapeHTML(order.status)}
                                            </span>
                                        </td>

                                    </tr>

                                `).join("")}

                            </tbody>

                        </table>

                    </div>

                `}

        </div>

    `;
}


/* ==========================================
   18. FILTER BUTTONS
   ========================================== */

function setupCategoryFilters() {

    const container = document.getElementById("category-filters");

    if (!container) return;

    container.addEventListener("click", function(event) {

        const button = event.target.closest(".filter-btn");

        if (!button) return;

        container.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category || "all";

        let filtered = category === "all"
            ? products
            : products.filter(product =>
                product.category.toLowerCase() === category.toLowerCase()
            );

        displayShopProducts(filtered);

    });
}


/* ==========================================
   19. EVENT LISTENERS
   ========================================== */

document.addEventListener("DOMContentLoaded", function() {

    // Initial products
    renderProducts();

    // Counters
    updateCounters();

    // Search products
    const searchInput = document.getElementById("product-search");

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // Sort products
    const sortSelect = document.getElementById("sort-products");

    if (sortSelect) {
        sortSelect.addEventListener("change", filterProducts);
    }

    // Category filters
    setupCategoryFilters();

    // Checkout form
    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }

    // Login form
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", loginUser);
    }

    // Contact form
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", submitContact);
    }

    // Navigation
    handleNavigation();

});


/* ==========================================
   END OF NOVA MART JAVASCRIPT
   ========================================== */

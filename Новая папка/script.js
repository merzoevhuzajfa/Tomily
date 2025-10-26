// Sample products data
const products = [
    {
        id: 1,
        title: "Стильная футболка из хлопка",
        price: 1299,
        rating: 4.5,
        reviews: 128,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=T-Shirt",
        category: "Одежда",
    },
    {
        id: 2,
        title: "Беспроводные наушники",
        price: 4599,
        rating: 4.8,
        reviews: 89,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Headphones",
        category: "Электроника",
    },
    {
        id: 3,
        title: "Кожаные кроссовки",
        price: 7899,
        rating: 4.6,
        reviews: 156,
        image: "https://via.placeholder.com/300x200/f093fb/ffffff?text=Shoes",
        category: "Обувь",
    },
    {
        id: 4,
        title: "Умные часы",
        price: 12999,
        rating: 4.7,
        reviews: 203,
        image: "https://via.placeholder.com/300x200/f5576c/ffffff?text=Watch",
        category: "Электроника",
    },
    {
        id: 5,
        title: "Джинсы классического кроя",
        price: 3299,
        rating: 4.4,
        reviews: 94,
        image: "https://via.placeholder.com/300x200/4facfe/ffffff?text=Jeans",
        category: "Одежда",
    },
    {
        id: 6,
        title: "Беспроводная мышь",
        price: 1999,
        rating: 4.3,
        reviews: 67,
        image: "https://via.placeholder.com/300x200/00d2ff/ffffff?text=Mouse",
        category: "Электроника",
    },
    {
        id: 7,
        title: "Спортивный рюкзак",
        price: 2499,
        rating: 4.6,
        reviews: 112,
        image: "https://via.placeholder.com/300x200/ffecd2/333333?text=Backpack",
        category: "Аксессуары",
    },
    {
        id: 8,
        title: "Книга по программированию",
        price: 1599,
        rating: 4.9,
        reviews: 45,
        image: "https://via.placeholder.com/300x200/a8edea/333333?text=Book",
        category: "Книги",
    },
    {
        id: 9,
        title: "Беспроводные наушники",
        price: 2499,
        rating: 4.6,
        reviews: 156,
        image: "https://via.placeholder.com/300x200/ff9a9e/ffffff?text=Headphones",
        category: "Электроника",
    },
    {
        id: 10,
        title: "Спортивные кроссовки",
        price: 4599,
        rating: 4.7,
        reviews: 203,
        image: "https://via.placeholder.com/300x200/fecfef/333333?text=Shoes",
        category: "Спорт",
    },
    {
        id: 11,
        title: "Кофемашина",
        price: 12999,
        rating: 4.9,
        reviews: 78,
        image: "https://via.placeholder.com/300x200/ffeaa7/333333?text=Coffee",
        category: "Дом и сад",
    },
    {
        id: 12,
        title: "Джинсы классические",
        price: 2999,
        rating: 4.4,
        reviews: 134,
        image: "https://via.placeholder.com/300x200/dda0dd/ffffff?text=Jeans",
        category: "Одежда",
    },
    {
        id: 13,
        title: "Умные часы",
        price: 8999,
        rating: 4.5,
        reviews: 167,
        image: "https://via.placeholder.com/300x200/98d8c8/ffffff?text=Watch",
        category: "Электроника",
    },
    {
        id: 14,
        title: "Йога-коврик",
        price: 1299,
        rating: 4.3,
        reviews: 92,
        image: "https://via.placeholder.com/300x200/f7dc6f/333333?text=Yoga",
        category: "Спорт",
    },
    {
        id: 15,
        title: "Крем для лица",
        price: 1899,
        rating: 4.6,
        reviews: 145,
        image: "https://via.placeholder.com/300x200/bb8fce/ffffff?text=Cream",
        category: "Красота",
    },
    {
        id: 16,
        title: "Детская игрушка",
        price: 799,
        rating: 4.8,
        reviews: 67,
        image: "https://via.placeholder.com/300x200/85c1e9/ffffff?text=Toy",
        category: "Детям",
    },
    {
        id: 17,
        title: "Планшет",
        price: 15999,
        rating: 4.7,
        reviews: 189,
        image: "https://via.placeholder.com/300x200/f8c471/ffffff?text=Tablet",
        category: "Электроника",
    },
    {
        id: 18,
        title: "Куртка зимняя",
        price: 5999,
        rating: 4.5,
        reviews: 112,
        image: "https://via.placeholder.com/300x200/82e0aa/ffffff?text=Jacket",
        category: "Одежда",
    },
    {
        id: 19,
        title: "Книга художественная",
        price: 599,
        rating: 4.4,
        reviews: 98,
        image: "https://via.placeholder.com/300x200/f1948a/ffffff?text=Novel",
        category: "Книги",
    },
    {
        id: 20,
        title: "Гантели",
        price: 2299,
        rating: 4.6,
        reviews: 76,
        image: "https://via.placeholder.com/300x200/85c1e9/ffffff?text=Dumbbells",
        category: "Спорт",
    },
    {
        id: 21,
        title: "Шампунь",
        price: 899,
        rating: 4.3,
        reviews: 123,
        image: "https://via.placeholder.com/300x200/f7dc6f/333333?text=Shampoo",
        category: "Красота",
    },
    {
        id: 22,
        title: "Детская одежда",
        price: 1299,
        rating: 4.7,
        reviews: 89,
        image: "https://via.placeholder.com/300x200/bb8fce/ffffff?text=Kids+Clothes",
        category: "Детям",
    },
    {
        id: 23,
        title: "Микроволновка",
        price: 6999,
        rating: 4.4,
        reviews: 156,
        image: "https://via.placeholder.com/300x200/82e0aa/ffffff?text=Microwave",
        category: "Дом и сад",
    },
    {
        id: 24,
        title: "Смартфон",
        price: 19999,
        rating: 4.8,
        reviews: 234,
        image: "https://via.placeholder.com/300x200/ff9a9e/ffffff?text=Phone",
        category: "Электроника",
    },
];

// Cart functionality
let cart = [];
let cartCount = 0;

// Pagination
let currentPage = 1;
const productsPerPage = 12;
let filteredProducts = [];

// DOM elements
const productsGrid = document.getElementById("productsGrid");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCountElement = document.querySelector(".cart-count");
const cartBtn = document.querySelector(".cart-btn");
const closeCartBtn = document.querySelector(".close-cart");

// Initialize the app
document.addEventListener("DOMContentLoaded", function () {
    renderProducts();
    setupEventListeners();
});

// Render products with pagination
function renderProducts(productsToRender = products) {
    filteredProducts = productsToRender;

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить поисковый запрос или фильтры</p>
            </div>
        `;
        renderPagination();
        return;
    }

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    productsGrid.innerHTML = "";
    paginatedProducts.forEach((product) => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    renderPagination();
}

// Render pagination
function renderPagination() {
    const pagination = document.getElementById("pagination");
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let paginationHTML = "";

    // Previous button
    paginationHTML += `
        <button class="pagination-btn" onclick="changePage(${currentPage - 1})" 
                ${currentPage === 1 ? "disabled" : ""}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;

    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
        paginationHTML += `<button class="pagination-btn" onclick="changePage(1)">1</button>`;
        if (startPage > 2) {
            paginationHTML += `<span class="pagination-info">...</span>`;
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === currentPage ? "active" : ""}" 
                    onclick="changePage(${i})">${i}</button>
        `;
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<span class="pagination-info">...</span>`;
        }
        paginationHTML += `<button class="pagination-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
    }

    // Next button
    paginationHTML += `
        <button class="pagination-btn" onclick="changePage(${currentPage + 1})" 
                ${currentPage === totalPages ? "disabled" : ""}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;

    // Page info
    const startItem = (currentPage - 1) * productsPerPage + 1;
    const endItem = Math.min(currentPage * productsPerPage, filteredProducts.length);
    paginationHTML += `
        <span class="pagination-info">
            Показано ${startItem}-${endItem} из ${filteredProducts.length} товаров
        </span>
    `;

    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderProducts(filteredProducts);

    // Scroll to top of products section
    document.querySelector(".products").scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${
        product.title
    }" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="product-placeholder" style="display: none;">
                <i class="fas fa-image"></i>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">${formatPrice(product.price)}</div>
            <div class="product-rating">
                <div class="stars">${generateStars(product.rating)}</div>
                <span class="rating-text">${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
                <button class="btn btn-secondary" onclick="toggleFavorite(${product.id})">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="btn btn-outline quick-view-btn" onclick="showQuickView(${product.id})" title="Быстрый просмотр">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-outline compare-btn" onclick="toggleCompare(${product.id})" title="Сравнить">
                    <i class="fas fa-balance-scale"></i>
                </button>
            </div>
        </div>
    `;
    return card;
}

// Generate stars for rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = "";

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
        minimumFractionDigits: 0,
    }).format(price);
}

// Add to cart
function addToCart(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
        showToast(`Количество товара "${product.title}" увеличено`, "success");
    } else {
        cart.push({
            ...product,
            quantity: 1,
        });
        showToast(`Товар "${product.title}" добавлен в корзину`, "success");
    }

    updateCartCount();
    showCartNotification();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find((item) => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        renderCartItems();
    }
}

// Update cart count
function updateCartCount() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = cartCount;
}

// Show cart notification
function showCartNotification() {
    // Simple notification - you can enhance this with a proper toast notification
    const notification = document.createElement("div");
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 3000;
        font-weight: 600;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    notification.textContent = "Товар добавлен в корзину!";

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Toggle favorite
function toggleFavorite(productId) {
    // Simple implementation - you can enhance this with localStorage
    console.log("Toggle favorite:", productId);
}

// Setup event listeners
function setupEventListeners() {
    // Cart modal
    cartBtn.addEventListener("click", () => {
        cartModal.classList.add("active");
        renderCartItems();
    });

    closeCartBtn.addEventListener("click", () => {
        cartModal.classList.remove("active");
    });

    // Close modal on backdrop click
    cartModal.addEventListener("click", (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove("active");
        }
    });

    // Quick view modal
    const quickViewModal = document.getElementById("quickViewModal");
    const quickViewClose = document.querySelector(".quick-view-close");

    if (quickViewClose) {
        quickViewClose.addEventListener("click", closeQuickView);
    }

    if (quickViewModal) {
        quickViewModal.addEventListener("click", (e) => {
            if (e.target === quickViewModal) {
                closeQuickView();
            }
        });
    }

    // Comparison modal
    const comparisonModal = document.getElementById("comparisonModal");
    const comparisonClose = document.querySelector(".comparison-close");

    if (comparisonClose) {
        comparisonClose.addEventListener("click", closeComparison);
    }

    if (comparisonModal) {
        comparisonModal.addEventListener("click", (e) => {
            if (e.target === comparisonModal) {
                closeComparison();
            }
        });
    }

    // Search functionality
    const searchInput = document.querySelector(".search-input");
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        filterProducts(query);
    });

    // Filter functionality
    const filterSelect = document.querySelector(".filter-select");
    filterSelect.addEventListener("change", (e) => {
        sortProducts(e.target.value);
    });

    // Category cards
    const categoryCards = document.querySelectorAll(".category-card");
    categoryCards.forEach((card, index) => {
        card.addEventListener("click", () => {
            const categories = ["Одежда", "Электроника", "Дом и сад", "Спорт"];
            filterByCategory(categories[index]);
        });
    });
}

// Filter products by search query
function filterProducts(query) {
    currentPage = 1; // Reset to first page
    const filtered = products.filter(
        (product) => product.title.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)
    );
    renderProducts(filtered);
}

// Filter by category
function filterByCategory(category) {
    currentPage = 1; // Reset to first page
    const filtered = products.filter((product) => product.category === category);
    renderProducts(filtered);
}

// Sort products
function sortProducts(sortBy) {
    currentPage = 1; // Reset to first page
    let sorted = [...(filteredProducts.length > 0 ? filteredProducts : products)];

    switch (sortBy) {
        case "По цене":
            sorted.sort((a, b) => a.price - b.price);
            break;
        case "По рейтингу":
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case "По популярности":
        default:
            sorted.sort((a, b) => b.reviews - a.reviews);
            break;
    }

    renderProducts(sorted);
}

// This function is now replaced by renderProducts with pagination

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Корзина пуста</h3>
                <p>Добавьте товары, чтобы оформить заказ</p>
            </div>
        `;
        cartTotal.textContent = "0 ₽";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((item) => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <i class="fas fa-image"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = formatPrice(total);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Корзина пуста!");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Заказ на сумму ${formatPrice(total)} успешно оформлен!`);

    // Clear cart
    cart = [];
    updateCartCount();
    renderCartItems();
    cartModal.classList.remove("active");
}

// Add checkout event listener
document.addEventListener("DOMContentLoaded", function () {
    const checkoutBtn = document.querySelector(".checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", checkout);
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    });
});

// Loading animation removed - browser handles loading naturally

// Notification system
function showNotification(title, message, type = "info", duration = 5000) {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;

    const iconMap = {
        success: "fas fa-check-circle",
        error: "fas fa-exclamation-circle",
        warning: "fas fa-exclamation-triangle",
        info: "fas fa-info-circle",
    };

    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${iconMap[type]}"></i>
            <div class="notification-text">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close" onclick="closeNotification(this)">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add("show"), 100);

    // Auto hide
    if (duration > 0) {
        setTimeout(() => closeNotification(notification.querySelector(".notification-close")), duration);
    }
}

function closeNotification(closeBtn) {
    const notification = closeBtn.closest(".notification");
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
}

// Toast notifications
function showToast(message, type = "info", duration = 3000) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    const container = document.getElementById("toastContainer");
    container.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add("show"), 100);

    // Auto hide
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Quick view functionality
let quickViewModal = null;

function showQuickView(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    quickViewModal = document.getElementById("quickViewModal");
    const quickViewBody = document.getElementById("quickViewBody");

    quickViewBody.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.title}" class="quick-view-image">
        </div>
        <div class="quick-view-info">
            <h3>${product.title}</h3>
            <div class="quick-view-price">${formatPrice(product.price)}</div>
            <div class="product-rating">
                <div class="stars">${generateStars(product.rating)}</div>
                <span class="rating-text">${product.rating} (${product.reviews})</span>
            </div>
            <p>${product.description || "Описание товара будет добавлено позже."}</p>
            <div class="quick-view-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
                <button class="btn btn-secondary" onclick="toggleFavorite(${product.id})">
                    <i class="fas fa-heart"></i> В избранное
                </button>
                <button class="btn btn-outline" onclick="window.location.href='product.html?id=${product.id}'">
                    Подробнее
                </button>
            </div>
        </div>
    `;

    quickViewModal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeQuickView() {
    if (quickViewModal) {
        quickViewModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Comparison functionality
let comparisonList = [];

function toggleCompare(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const index = comparisonList.findIndex((p) => p.id === productId);
    const compareBtn = document.querySelector(`[onclick="toggleCompare(${productId})"]`);

    if (index > -1) {
        // Remove from comparison
        comparisonList.splice(index, 1);
        compareBtn.classList.remove("active");
        showToast("Товар удален из сравнения", "info");
    } else {
        // Add to comparison
        if (comparisonList.length >= 4) {
            showToast("Можно сравнить максимум 4 товара", "warning");
            return;
        }
        comparisonList.push(product);
        compareBtn.classList.add("active");
        showToast("Товар добавлен в сравнение", "success");
    }

    updateComparisonUI();
}

function updateComparisonUI() {
    const compareBtn = document.querySelector('.action-btn[onclick*="compare"]');
    if (!compareBtn) return;

    const count = comparisonList.length;
    let countElement = compareBtn.querySelector(".compare-count");

    if (count > 0) {
        if (!countElement) {
            countElement = document.createElement("span");
            countElement.className = "compare-count";
            compareBtn.appendChild(countElement);
        }
        countElement.textContent = count;
    } else if (countElement) {
        countElement.remove();
    }
}

function showComparison() {
    if (comparisonList.length === 0) {
        showToast("Добавьте товары для сравнения", "warning");
        return;
    }

    const comparisonModal = document.getElementById("comparisonModal");
    const comparisonBody = document.getElementById("comparisonBody");

    let tableHTML = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Характеристика</th>
                    ${comparisonList
                        .map(
                            (product) => `
                        <th class="comparison-product">
                            <img src="${product.image}" alt="${product.title}">
                            <h4>${product.title}</h4>
                            <div class="price">${formatPrice(product.price)}</div>
                            <button class="comparison-remove" onclick="removeFromComparison(${product.id})">Удалить</button>
                        </th>
                    `
                        )
                        .join("")}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Рейтинг</strong></td>
                    ${comparisonList.map((product) => `<td>${product.rating} (${product.reviews})</td>`).join("")}
                </tr>
                <tr>
                    <td><strong>Категория</strong></td>
                    ${comparisonList.map((product) => `<td>${product.category}</td>`).join("")}
                </tr>
                <tr>
                    <td><strong>Цена</strong></td>
                    ${comparisonList.map((product) => `<td>${formatPrice(product.price)}</td>`).join("")}
                </tr>
            </tbody>
        </table>
    `;

    comparisonBody.innerHTML = tableHTML;
    comparisonModal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function removeFromComparison(productId) {
    comparisonList = comparisonList.filter((p) => p.id !== productId);
    updateComparisonUI();

    if (comparisonList.length === 0) {
        closeComparison();
    } else {
        showComparison(); // Refresh the table
    }
}

function closeComparison() {
    const comparisonModal = document.getElementById("comparisonModal");
    comparisonModal.style.display = "none";
    document.body.style.overflow = "auto";
}

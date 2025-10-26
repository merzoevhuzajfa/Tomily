// Profile page functionality
document.addEventListener("DOMContentLoaded", function () {
    // Load user data
    loadUserData();

    // Load initial tab content
    showTab("personal");

    // Setup event listeners
    setupProfileEventListeners();
});

// Sample user data
const userData = {
    id: 1,
    firstName: "Иван",
    lastName: "Иванов",
    email: "ivan@example.com",
    phone: "+7 (999) 123-45-67",
    birthDate: "1990-01-01",
    gender: "male",
    avatar: "https://via.placeholder.com/100x100/667eea/ffffff?text=U",
    stats: {
        orders: 12,
        reviews: 5,
    },
};

// Sample orders data
const ordersData = [
    {
        id: "ORD-001",
        date: "2024-12-15",
        status: "delivered",
        total: 4599,
        items: [
            {
                id: 1,
                title: "Беспроводные наушники",
                price: 4599,
                quantity: 1,
                image: "https://via.placeholder.com/50x50/764ba2/ffffff?text=H",
            },
        ],
    },
    {
        id: "ORD-002",
        date: "2024-12-10",
        status: "shipped",
        total: 7899,
        items: [
            {
                id: 3,
                title: "Кожаные кроссовки",
                price: 7899,
                quantity: 1,
                image: "https://via.placeholder.com/50x50/f093fb/ffffff?text=S",
            },
        ],
    },
    {
        id: "ORD-003",
        date: "2024-12-05",
        status: "pending",
        total: 1299,
        items: [
            {
                id: 1,
                title: "Стильная футболка",
                price: 1299,
                quantity: 1,
                image: "https://via.placeholder.com/50x50/667eea/ffffff?text=T",
            },
        ],
    },
];

// Sample favorites data
const favoritesData = [
    { id: 2, title: "Беспроводные наушники", price: 4599, image: "https://via.placeholder.com/200x150/764ba2/ffffff?text=Headphones" },
    { id: 4, title: "Умные часы", price: 12999, image: "https://via.placeholder.com/200x150/f5576c/ffffff?text=Watch" },
    { id: 7, title: "Спортивный рюкзак", price: 2499, image: "https://via.placeholder.com/200x150/ffecd2/333333?text=Backpack" },
];

// Sample addresses data
const addressesData = [
    {
        id: 1,
        type: "Дом",
        address: "ул. Пушкина, д. 10, кв. 5\nМосква, 123456",
        isDefault: true,
    },
    {
        id: 2,
        type: "Работа",
        address: "ул. Ленина, д. 25, офис 301\nМосква, 123456",
        isDefault: false,
    },
];

// Sample reviews data
const reviewsData = [
    {
        id: 1,
        productTitle: "Беспроводные наушники",
        rating: 5,
        date: "2024-12-15",
        text: "Отличные наушники! Качество звука превосходное, батарея держится долго. Рекомендую!",
    },
    {
        id: 2,
        productTitle: "Кожаные кроссовки",
        rating: 4,
        date: "2024-12-10",
        text: "Хорошие кроссовки, удобные. Единственный минус - размер оказался немного больше.",
    },
];

// Load user data
function loadUserData() {
    document.getElementById("userName").textContent = `${userData.firstName} ${userData.lastName}`;
    document.getElementById("userEmail").textContent = userData.email;

    // Update stats
    const stats = document.querySelectorAll(".stat-number");
    stats[0].textContent = userData.stats.orders;
    stats[1].textContent = userData.stats.reviews;
}

// Show tab content
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
    });

    // Remove active class from all nav links
    document.querySelectorAll(".profile-nav-link").forEach((link) => {
        link.classList.remove("active");
    });

    // Show selected tab
    document.getElementById(tabName).classList.add("active");

    // Add active class to corresponding nav link
    document.querySelector(`[onclick="showTab('${tabName}')"]`).classList.add("active");

    // Load tab-specific content
    switch (tabName) {
        case "orders":
            loadOrders();
            break;
        case "favorites":
            loadFavorites();
            break;
        case "addresses":
            loadAddresses();
            break;
        case "reviews":
            loadReviews();
            break;
    }
}

// Load orders
function loadOrders() {
    const ordersList = document.getElementById("ordersList");

    if (ordersData.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-shopping-bag" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>У вас пока нет заказов</h3>
                <p>Начните покупки, чтобы увидеть их здесь</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 20px; display: inline-block;">Перейти к покупкам</a>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = ordersData
        .map(
            (order) => `
        <div class="order-item">
            <div class="order-header">
                <div>
                    <div class="order-number">Заказ #${order.id}</div>
                    <div class="order-date">${formatDate(order.date)}</div>
                </div>
                <div class="order-status status-${order.status}">${getStatusText(order.status)}</div>
            </div>
            
            <div class="order-items">
                ${order.items
                    .map(
                        (item) => `
                    <div class="order-item-product">
                        <div class="order-item-image">
                            <i class="fas fa-image"></i>
                        </div>
                        <div class="order-item-info">
                            <div class="order-item-title">${item.title}</div>
                            <div class="order-item-price">${formatPrice(item.price)} × ${item.quantity}</div>
                        </div>
                    </div>
                `
                    )
                    .join("")}
            </div>
            
            <div class="order-footer">
                <div class="order-total">Итого: ${formatPrice(order.total)}</div>
                <div class="order-actions">
                    <button class="btn btn-secondary" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i> Подробнее
                    </button>
                    ${
                        order.status === "delivered"
                            ? `
                        <button class="btn btn-outline" onclick="reorder('${order.id}')">
                            <i class="fas fa-redo"></i> Повторить
                        </button>
                    `
                            : ""
                    }
                </div>
            </div>
        </div>
    `
        )
        .join("");
}

// Load favorites
function loadFavorites() {
    const favoritesGrid = document.getElementById("favoritesGrid");

    if (favoritesData.length === 0) {
        favoritesGrid.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666; grid-column: 1 / -1;">
                <i class="fas fa-heart" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>Список избранного пуст</h3>
                <p>Добавьте товары в избранное, чтобы они появились здесь</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 20px; display: inline-block;">Перейти к покупкам</a>
            </div>
        `;
        return;
    }

    favoritesGrid.innerHTML = favoritesData
        .map(
            (item) => `
        <div class="favorite-item">
            <button class="remove-favorite" onclick="removeFavorite(${item.id})">
                <i class="fas fa-times"></i>
            </button>
            <div class="favorite-item-image">
                <i class="fas fa-image"></i>
            </div>
            <div class="favorite-item-title">${item.title}</div>
            <div class="favorite-item-price">${formatPrice(item.price)}</div>
            <div class="favorite-item-actions">
                <button class="btn btn-primary" onclick="addToCart(${item.id})">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
                <button class="btn btn-secondary" onclick="viewProduct(${item.id})">
                    <i class="fas fa-eye"></i> Посмотреть
                </button>
            </div>
        </div>
    `
        )
        .join("");
}

// Load addresses
function loadAddresses() {
    const addressesList = document.getElementById("addressesList");

    if (addressesData.length === 0) {
        addressesList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666; grid-column: 1 / -1;">
                <i class="fas fa-map-marker-alt" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>Адреса не добавлены</h3>
                <p>Добавьте адрес доставки для удобства оформления заказов</p>
                <button class="btn btn-primary" onclick="addAddress()" style="margin-top: 20px;">Добавить адрес</button>
            </div>
        `;
        return;
    }

    addressesList.innerHTML = addressesData
        .map(
            (address) => `
        <div class="address-item ${address.isDefault ? "default" : ""}">
            ${address.isDefault ? '<div class="default-badge">По умолчанию</div>' : ""}
            <div class="address-type">${address.type}</div>
            <div class="address-text">${address.address.replace(/\n/g, "<br>")}</div>
            <div class="address-actions">
                <button class="btn btn-secondary" onclick="editAddress(${address.id})">
                    <i class="fas fa-edit"></i> Редактировать
                </button>
                <button class="btn btn-outline" onclick="deleteAddress(${address.id})">
                    <i class="fas fa-trash"></i> Удалить
                </button>
                ${
                    !address.isDefault
                        ? `
                    <button class="btn btn-primary" onclick="setDefaultAddress(${address.id})">
                        <i class="fas fa-star"></i> По умолчанию
                    </button>
                `
                        : ""
                }
            </div>
        </div>
    `
        )
        .join("");
}

// Load reviews
function loadReviews() {
    const reviewsList = document.getElementById("reviewsList");

    if (reviewsData.length === 0) {
        reviewsList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-star" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>У вас пока нет отзывов</h3>
                <p>Оставьте отзыв о купленных товарах</p>
            </div>
        `;
        return;
    }

    reviewsList.innerHTML = reviewsData
        .map(
            (review) => `
        <div class="review-item">
            <div class="review-header">
                <div class="review-product">${review.productTitle}</div>
                <div class="review-date">${formatDate(review.date)}</div>
            </div>
            <div class="review-rating">${generateStars(review.rating)}</div>
            <div class="review-text">${review.text}</div>
        </div>
    `
        )
        .join("");
}

// Edit personal data
function editPersonalData() {
    const form = document.getElementById("personalForm");
    const inputs = form.querySelectorAll("input, select");
    const buttons = form.querySelectorAll(".form-actions button");

    inputs.forEach((input) => {
        input.removeAttribute("readonly");
        input.removeAttribute("disabled");
        input.style.background = "white";
    });

    buttons.forEach((button) => (button.style.display = "inline-block"));

    document.querySelector('[onclick="editPersonalData()"]').style.display = "none";
}

// Cancel edit
function cancelEdit() {
    const form = document.getElementById("personalForm");
    const inputs = form.querySelectorAll("input, select");
    const buttons = form.querySelectorAll(".form-actions button");

    inputs.forEach((input) => {
        input.setAttribute("readonly", "readonly");
        input.setAttribute("disabled", "disabled");
        input.style.background = "#f8f9fa";
    });

    buttons.forEach((button) => (button.style.display = "none"));

    document.querySelector('[onclick="editPersonalData()"]').style.display = "inline-block";
}

// Filter orders
function filterOrders(status) {
    const filteredOrders = status === "all" ? ordersData : ordersData.filter((order) => order.status === status);

    // Update orders display
    const ordersList = document.getElementById("ordersList");

    if (filteredOrders.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; color: #ccc;"></i>
                <h3>Заказы не найдены</h3>
                <p>Попробуйте изменить фильтр</p>
            </div>
        `;
        return;
    }

    // Re-render with filtered data
    const originalData = ordersData;
    ordersData.splice(0, ordersData.length, ...filteredOrders);
    loadOrders();
    ordersData.splice(0, ordersData.length, ...originalData);
}

// Remove favorite
function removeFavorite(itemId) {
    const index = favoritesData.findIndex((item) => item.id === itemId);
    if (index > -1) {
        favoritesData.splice(index, 1);
        loadFavorites();
        showNotification("Товар удален из избранного");
    }
}

// Clear all favorites
function clearFavorites() {
    if (confirm("Вы уверены, что хотите очистить весь список избранного?")) {
        favoritesData.length = 0;
        loadFavorites();
        showNotification("Список избранного очищен");
    }
}

// Add address
function addAddress() {
    const type = prompt("Тип адреса (например: Дом, Работа):");
    if (!type) return;

    const address = prompt("Адрес:");
    if (!address) return;

    const newAddress = {
        id: addressesData.length + 1,
        type: type,
        address: address,
        isDefault: addressesData.length === 0,
    };

    addressesData.push(newAddress);
    loadAddresses();
    showNotification("Адрес добавлен");
}

// Edit address
function editAddress(addressId) {
    const address = addressesData.find((addr) => addr.id === addressId);
    if (!address) return;

    const newType = prompt("Тип адреса:", address.type);
    if (newType) address.type = newType;

    const newAddress = prompt("Адрес:", address.address);
    if (newAddress) address.address = newAddress;

    loadAddresses();
    showNotification("Адрес обновлен");
}

// Delete address
function deleteAddress(addressId) {
    if (confirm("Вы уверены, что хотите удалить этот адрес?")) {
        const index = addressesData.findIndex((addr) => addr.id === addressId);
        if (index > -1) {
            addressesData.splice(index, 1);
            loadAddresses();
            showNotification("Адрес удален");
        }
    }
}

// Set default address
function setDefaultAddress(addressId) {
    addressesData.forEach((addr) => (addr.isDefault = false));
    const address = addressesData.find((addr) => addr.id === addressId);
    if (address) {
        address.isDefault = true;
        loadAddresses();
        showNotification("Адрес установлен по умолчанию");
    }
}

// View order
function viewOrder(orderId) {
    alert(`Просмотр заказа #${orderId}`);
}

// Reorder
function reorder(orderId) {
    alert(`Повтор заказа #${orderId}`);
}

// View product
function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Edit avatar
function editAvatar() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                document.getElementById("profileAvatar").src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}

// Change password
function changePassword() {
    const currentPassword = prompt("Текущий пароль:");
    if (!currentPassword) return;

    const newPassword = prompt("Новый пароль:");
    if (!newPassword) return;

    const confirmPassword = prompt("Подтвердите новый пароль:");
    if (newPassword !== confirmPassword) {
        alert("Пароли не совпадают");
        return;
    }

    showNotification("Пароль изменен");
}

// Logout
function logout() {
    if (confirm("Вы уверены, что хотите выйти из аккаунта?")) {
        window.location.href = "index.html";
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU");
}

function getStatusText(status) {
    const statusMap = {
        pending: "В обработке",
        shipped: "Отправлен",
        delivered: "Доставлен",
        cancelled: "Отменен",
    };
    return statusMap[status] || status;
}

function showNotification(message) {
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
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Setup event listeners
function setupProfileEventListeners() {
    // Form submission
    const personalForm = document.getElementById("personalForm");
    if (personalForm) {
        personalForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Update user data
            userData.firstName = document.getElementById("firstName").value;
            userData.lastName = document.getElementById("lastName").value;
            userData.email = document.getElementById("email").value;
            userData.phone = document.getElementById("phone").value;
            userData.birthDate = document.getElementById("birthDate").value;
            userData.gender = document.getElementById("gender").value;

            // Update display
            loadUserData();
            cancelEdit();
            showNotification("Данные сохранены");
        });
    }
}

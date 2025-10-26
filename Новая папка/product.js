// Product page functionality
document.addEventListener("DOMContentLoaded", function () {
    // Get product ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id") || 1;

    // Load product details
    loadProductDetails(parseInt(productId));

    // Setup event listeners
    setupProductEventListeners();
});

// Load product details
function loadProductDetails(productId) {
    // Find product in the products array (from script.js)
    const product = products.find((p) => p.id === productId);

    if (!product) {
        showProductNotFound();
        return;
    }

    // Update breadcrumbs
    updateBreadcrumbs(product);

    // Render product details
    renderProductDetails(product);

    // Load related products
    loadRelatedProducts(product.category, productId);
}

// Update breadcrumbs
function updateBreadcrumbs(product) {
    const categoryLink = document.getElementById("categoryLink");
    const productTitle = document.getElementById("productTitle");

    categoryLink.textContent = product.category;
    categoryLink.href = `index.html?category=${encodeURIComponent(product.category)}`;
    productTitle.textContent = product.title;
}

// Render product details
function renderProductDetails(product) {
    const productDetails = document.getElementById("productDetails");

    // Sample product data with more details
    const productData = {
        ...product,
        oldPrice: Math.round(product.price * 1.3),
        discount: Math.round((1 - product.price / (product.price * 1.3)) * 100),
        description:
            "Высококачественный товар, изготовленный из лучших материалов. Идеально подходит для повседневного использования. Гарантия качества и долговечности.",
        features: [
            "Высокое качество материалов",
            "Современный дизайн",
            "Удобство в использовании",
            "Долговечность",
            "Гарантия производителя",
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Черный", value: "#000000" },
            { name: "Белый", value: "#ffffff" },
            { name: "Серый", value: "#808080" },
            { name: "Синий", value: "#0000ff" },
            { name: "Красный", value: "#ff0000" },
        ],
        images: [
            product.image,
            "https://via.placeholder.com/500x500/667eea/ffffff?text=Image+2",
            "https://via.placeholder.com/500x500/764ba2/ffffff?text=Image+3",
            "https://via.placeholder.com/500x500/f093fb/ffffff?text=Image+4",
        ],
        reviews: [
            {
                name: "Анна Смирнова",
                rating: 5,
                date: "15.12.2024",
                text: "Отличный товар! Качество на высоте, доставка быстрая. Рекомендую!",
            },
            {
                name: "Михаил Петров",
                rating: 4,
                date: "10.12.2024",
                text: "Хорошее качество, но размер оказался немного больше ожидаемого.",
            },
            {
                name: "Елена Козлова",
                rating: 5,
                date: "05.12.2024",
                text: "Превосходно! Всё как на фото, очень довольна покупкой.",
            },
        ],
    };

    productDetails.innerHTML = `
        <div class="product-gallery">
            <div class="main-image">
                <img src="${productData.images[0]}" alt="${
        product.title
    }" id="mainImage" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="image-placeholder" style="display: none;">
                    <i class="fas fa-image"></i>
                </div>
            </div>
            <div class="thumbnail-gallery">
                ${productData.images
                    .map(
                        (image, index) => `
                    <div class="thumbnail ${index === 0 ? "active" : ""}" onclick="changeMainImage('${image}', this)">
                        <img src="${image}" alt="Thumbnail ${
                            index + 1
                        }" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="image-placeholder" style="display: none;">
                            <i class="fas fa-image"></i>
                        </div>
                    </div>
                `
                    )
                    .join("")}
            </div>
        </div>
        
        <div class="product-info">
            <h1 class="product-title">${productData.title}</h1>
            
            <div class="product-rating">
                <div class="stars">${generateStars(productData.rating)}</div>
                <span class="rating-text">${productData.rating}</span>
                <a href="#reviews" class="reviews-link">(${productData.reviews} отзывов)</a>
            </div>
            
            <div class="product-price">
                <span>${formatPrice(productData.price)}</span>
                <span class="old-price">${formatPrice(productData.oldPrice)}</span>
                <span class="discount">-${productData.discount}%</span>
            </div>
            
            <div class="product-description">
                <p>${productData.description}</p>
            </div>
            
            <div class="product-features">
                <h3 class="features-title">Основные характеристики:</h3>
                <ul class="features-list">
                    ${productData.features.map((feature) => `<li>${feature}</li>`).join("")}
                </ul>
            </div>
            
            <div class="product-options">
                <div class="option-group">
                    <label class="option-label">Размер:</label>
                    <div class="size-options">
                        ${productData.sizes
                            .map(
                                (size) => `
                            <div class="size-option" onclick="selectSize('${size}', this)">${size}</div>
                        `
                            )
                            .join("")}
                    </div>
                </div>
                
                <div class="option-group">
                    <label class="option-label">Цвет:</label>
                    <div class="color-options">
                        ${productData.colors
                            .map(
                                (color, index) => `
                            <div class="color-option ${index === 0 ? "selected" : ""}" 
                                 style="background-color: ${color.value}" 
                                 onclick="selectColor('${color.name}', this)"
                                 title="${color.name}"></div>
                        `
                            )
                            .join("")}
                    </div>
                </div>
                
                <div class="option-group">
                    <label class="option-label">Количество:</label>
                    <div class="quantity-selector">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                            <input type="number" class="quantity-input" value="1" min="1" max="99" id="quantityInput">
                            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="product-actions">
                <button class="action-button btn-primary" onclick="addToCart(${productData.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Добавить в корзину
                </button>
                <button class="action-button btn-secondary" onclick="toggleFavorite(${productData.id})">
                    <i class="fas fa-heart"></i>
                    В избранное
                </button>
                <button class="action-button btn-outline" onclick="shareProduct()">
                    <i class="fas fa-share"></i>
                    Поделиться
                </button>
            </div>
            
            <div class="product-tabs">
                <div class="tab-navigation">
                    <button class="tab-button active" onclick="switchTab('description', this)">Описание</button>
                    <button class="tab-button" onclick="switchTab('specifications', this)">Характеристики</button>
                    <button class="tab-button" onclick="switchTab('reviews', this)">Отзывы</button>
                    <button class="tab-button" onclick="switchTab('delivery', this)">Доставка</button>
                </div>
                
                <div class="tab-content active" id="description">
                    <p>${productData.description}</p>
                    <p>Этот товар изготовлен с использованием современных технологий и качественных материалов. Он идеально подходит для повседневного использования и прослужит вам долгие годы.</p>
                </div>
                
                <div class="tab-content" id="specifications">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: 600;">Материал</td>
                            <td style="padding: 10px; border-bottom: 1px solid #eee;">Высококачественные материалы</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: 600;">Цвет</td>
                            <td style="padding: 10px; border-bottom: 1px solid #eee;">Различные варианты</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: 600;">Размеры</td>
                            <td style="padding: 10px; border-bottom: 1px solid #eee;">XS, S, M, L, XL, XXL</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: 600;">Гарантия</td>
                            <td style="padding: 10px; border-bottom: 1px solid #eee;">1 год</td>
                        </tr>
                    </table>
                </div>
                
                <div class="tab-content" id="reviews">
                    <div class="reviews-section">
                        ${productData.reviews
                            .map(
                                (review) => `
                            <div class="review-item">
                                <div class="review-header">
                                    <span class="reviewer-name">${review.name}</span>
                                    <span class="review-date">${review.date}</span>
                                </div>
                                <div class="review-rating">${generateStars(review.rating)}</div>
                                <div class="review-text">${review.text}</div>
                            </div>
                        `
                            )
                            .join("")}
                    </div>
                </div>
                
                <div class="tab-content" id="delivery">
                    <h4>Способы доставки:</h4>
                    <ul>
                        <li><strong>Курьерская доставка</strong> - 1-2 дня, 300 ₽</li>
                        <li><strong>Почта России</strong> - 3-7 дней, 200 ₽</li>
                        <li><strong>Самовывоз</strong> - бесплатно, 1 день</li>
                        <li><strong>Экспресс-доставка</strong> - в день заказа, 500 ₽</li>
                    </ul>
                    <h4>Способы оплаты:</h4>
                    <ul>
                        <li>Наличными при получении</li>
                        <li>Банковской картой</li>
                        <li>Электронными деньгами</li>
                        <li>Банковским переводом</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Change main image
function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById("mainImage");
    mainImage.src = imageSrc;

    // Update active thumbnail
    document.querySelectorAll(".thumbnail").forEach((t) => t.classList.remove("active"));
    thumbnail.classList.add("active");
}

// Select size
function selectSize(size, element) {
    document.querySelectorAll(".size-option").forEach((opt) => opt.classList.remove("selected"));
    element.classList.add("selected");
}

// Select color
function selectColor(color, element) {
    document.querySelectorAll(".color-option").forEach((opt) => opt.classList.remove("selected"));
    element.classList.add("selected");
}

// Change quantity
function changeQuantity(change) {
    const quantityInput = document.getElementById("quantityInput");
    let currentValue = parseInt(quantityInput.value);
    let newValue = currentValue + change;

    if (newValue >= 1 && newValue <= 99) {
        quantityInput.value = newValue;
    }
}

// Switch tab
function switchTab(tabName, button) {
    // Hide all tab contents
    document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
    });

    // Remove active class from all buttons
    document.querySelectorAll(".tab-button").forEach((btn) => {
        btn.classList.remove("active");
    });

    // Show selected tab content
    document.getElementById(tabName).classList.add("active");
    button.classList.add("active");
}

// Load related products
function loadRelatedProducts(category, currentProductId) {
    const relatedProducts = products.filter((p) => p.category === category && p.id !== currentProductId).slice(0, 4);

    const relatedProductsGrid = document.getElementById("relatedProducts");

    if (relatedProducts.length === 0) {
        relatedProductsGrid.innerHTML = '<p style="text-align: center; color: #666;">Похожие товары не найдены</p>';
        return;
    }

    relatedProductsGrid.innerHTML = relatedProducts
        .map(
            (product) => `
        <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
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
            </div>
        </div>
    `
        )
        .join("");
}

// Show product not found
function showProductNotFound() {
    const productDetails = document.getElementById("productDetails");
    productDetails.innerHTML = `
        <div style="text-align: center; padding: 60px 20px; color: #666;">
            <i class="fas fa-exclamation-triangle" style="font-size: 4rem; margin-bottom: 20px; color: #ffc107;"></i>
            <h2>Товар не найден</h2>
            <p>К сожалению, запрашиваемый товар не существует или был удален.</p>
            <a href="index.html" style="display: inline-block; margin-top: 20px; padding: 12px 24px; background: #667eea; color: white; text-decoration: none; border-radius: 25px;">Вернуться на главную</a>
        </div>
    `;
}

// Share product
function shareProduct() {
    if (navigator.share) {
        navigator.share({
            title: document.querySelector(".product-title").textContent,
            text: "Посмотрите этот товар на Tomily",
            url: window.location.href,
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert("Ссылка скопирована в буфер обмена!");
        });
    }
}

// Setup event listeners
function setupProductEventListeners() {
    // Quantity input validation
    const quantityInput = document.getElementById("quantityInput");
    if (quantityInput) {
        quantityInput.addEventListener("change", function () {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) {
                this.value = 1;
            } else if (value > 99) {
                this.value = 99;
            }
        });
    }

    // Smooth scroll to reviews
    document.querySelectorAll('a[href="#reviews"]').forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            switchTab("reviews", document.querySelector('[onclick*="reviews"]'));
        });
    });
}

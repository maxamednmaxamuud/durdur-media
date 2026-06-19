let allProducts = [];

// Load products from data.js
async function fetchProducts() {
    // Simulating an async fetch, but using the globally available productsData
    allProducts = typeof productsData !== 'undefined' ? productsData : [];
    return allProducts;
}

// Get products with optional filters
function getProducts(filters = {}) {
    let result = [...allProducts];

    if (filters.category && filters.category !== 'All') {
        result = result.filter(p => p.category === filters.category);
    }
    if (filters.featured) {
        result = result.filter(p => p.featured);
    }
    if (filters.newArrival) {
        result = result.filter(p => p.newArrival);
    }
    if (filters.search) {
        const query = filters.search.toLowerCase();
        result = result.filter(p => p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    }
    if (filters.minPrice !== undefined) {
        result = result.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        result = result.filter(p => p.price <= filters.maxPrice);
    }

    // Sorting
    if (filters.sortBy) {
        switch (filters.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                result = result.filter(p => p.newArrival).concat(result.filter(p => !p.newArrival));
                break;
        }
    }

    return result;
}

// Generate Star Rating HTML
function generateStars(rating) {
    let html = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star"></i>';
    }
    if (hasHalf) {
        html += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star"></i>';
    }
    return html;
}

// Render Products to a container
function renderProducts(products, container) {
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 40px;"><p>No products found matching your criteria.</p></div>';
        return;
    }

    container.innerHTML = '';
    products.forEach(product => {
        const isWishlisted = checkWishlist(product.id);
        const heartClass = isWishlisted ? 'fas fa-heart' : 'far fa-heart';
        const heartStyle = isWishlisted ? 'color: var(--danger-color);' : '';

        const badgeHtml = product.isSale ? '<div class="product-badge">SALE</div>' : 
                          (product.newArrival ? '<div class="product-badge" style="background-color: var(--success-color);">NEW</div>' : '');

        const priceHtml = product.originalPrice 
            ? `<span class="product-price">${formatPrice(product.price)}</span><span class="original-price">${formatPrice(product.originalPrice)}</span>`
            : `<span class="product-price">${formatPrice(product.price)}</span>`;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${badgeHtml}
            <div class="product-image">
                <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.title}"></a>
                <div class="product-actions-overlay">
                    <button class="action-btn" onclick="toggleWishlist(${product.id}, this)" title="Wishlist"><i class="${heartClass}" style="${heartStyle}"></i></button>
                    <button class="action-btn" onclick="quickView(${product.id})" title="Quick View"><i class="fas fa-eye"></i></button>
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart"><i class="fas fa-shopping-cart"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <a href="product.html?id=${product.id}"><h3 class="product-title">${product.title}</h3></a>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price-row">
                    <div>${priceHtml}</div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Get Product By ID
function getProductById(id) {
    return allProducts.find(p => p.id === parseInt(id));
}

// Temporary stubs if cart.js / wishlist.js aren't loaded yet
if (typeof addToCart !== 'function') {
    window.addToCart = function(id) {
        console.warn('Cart module not loaded');
    }
}
if (typeof toggleWishlist !== 'function') {
    window.toggleWishlist = function(id, btn) {
        console.warn('Wishlist module not loaded');
    }
}
if (typeof checkWishlist !== 'function') {
    window.checkWishlist = function(id) { return false; }
}

function quickView(id) {
    window.location.href = `product.html?id=${id}`;
}

// cart.js - Handles Shopping Cart Logic

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartWishlistBadges === 'function') {
        updateCartWishlistBadges();
    }
}

window.addToCart = function(productId, quantity = 1) {
    if (typeof getProductById !== 'function') {
        console.error('Products module not loaded.');
        return;
    }

    const product = getProductById(productId);
    if (!product) return;

    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    
    if (typeof showToast === 'function') {
        showToast(`${product.title} added to cart!`);
    } else {
        alert('Added to cart!');
    }
};

window.removeFromCart = function(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    
    // If on cart page, re-render
    if (typeof renderCart === 'function') {
        renderCart();
    }
    
    if (typeof showToast === 'function') {
        showToast('Item removed from cart.');
    }
};

window.updateCartQuantity = function(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        saveCart(cart);
        
        // If on cart page, re-render
        if (typeof renderCart === 'function') {
            renderCart();
        }
    }
};

window.clearCart = function() {
    localStorage.removeItem('cart');
    if (typeof updateCartWishlistBadges === 'function') {
        updateCartWishlistBadges();
    }
};

// wishlist.js - Handles Wishlist Logic

function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    if (typeof updateCartWishlistBadges === 'function') {
        updateCartWishlistBadges();
    }
}

window.checkWishlist = function(productId) {
    const wishlist = getWishlist();
    return wishlist.includes(productId);
};

window.toggleWishlist = function(productId, btnElement) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    
    let isAdded = false;

    if (index === -1) {
        // Add
        wishlist.push(productId);
        isAdded = true;
    } else {
        // Remove
        wishlist.splice(index, 1);
    }

    saveWishlist(wishlist);
    
    // Update button UI if provided
    if (btnElement) {
        const icon = btnElement.querySelector('i');
        if (icon) {
            if (isAdded) {
                icon.className = 'fas fa-heart';
                icon.style.color = 'var(--danger-color)';
            } else {
                icon.className = 'far fa-heart';
                icon.style.color = '';
            }
        }
    }
    
    // If on wishlist page, re-render
    if (typeof renderWishlist === 'function') {
        renderWishlist();
    }

    if (typeof showToast === 'function') {
        showToast(isAdded ? 'Added to wishlist!' : 'Removed from wishlist.');
    }
};

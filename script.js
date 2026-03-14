// State
let restaurants = [];

// DOM Elements
const promoContainer = document.getElementById('promo-carousel');
const categoryContainer = document.getElementById('category-list');
const restaurantGrid = document.getElementById('restaurant-grid');
const cartBadge = document.getElementById('cart-count');

// UI Helpers
function setStatus(connected) {
    const statusEl = document.getElementById('backend-status');
    if (statusEl) {
        statusEl.textContent = connected ? '● Connected' : '● Disconnected';
        statusEl.className = connected ? 'status-connected' : 'status-disconnected';
    }
}

// Fetch and Render Promos
async function loadPromos() {
    try {
        const response = await fetch('/api/promos');
        const promos = await response.json();
        promoContainer.innerHTML = promos.map(promo => `
            <div class="promo-item">
                <img src="${promo.image}" alt="${promo.title}" class="promo-img">
            </div>
        `).join('');
    } catch (err) {
        console.error('Failed to load promos:', err);
    }
}

// Fetch and Render Categories
async function loadCategories() {
    try {
        const response = await fetch('/api/categories');
        const categories = await response.json();
        categoryContainer.innerHTML = categories.map(cat => `
            <div class="category-item">
                <div class="category-icon">
                    <img src="${cat.image}" alt="${cat.name}" class="category-img">
                </div>
                <p>${cat.name}</p>
            </div>
        `).join('');
    } catch (err) {
        console.error('Failed to load categories:', err);
    }
}

// Fetch and Render Restaurants
async function loadRestaurants() {
    try {
        const response = await fetch('/api/restaurants');
        restaurants = await response.json();
        renderRestaurants(restaurants);
    } catch (err) {
        console.error('Failed to load restaurants:', err);
    }
}

function renderRestaurants(data) {
    restaurantGrid.innerHTML = data.map(res => `
        <div class="res-card" onclick="addToCart('${res.name}')">
            <div class="res-img-container">
                <img src="${res.image}" alt="${res.name}" class="res-img">
                ${res.offer ? `<div class="res-offer-pill">${res.offer}</div>` : ''}
                <div class="add-overlay">Add to Cart +</div>
            </div>
            <div class="res-info">
                <h3>${res.name}</h3>
                <div class="res-meta">
                    <div class="res-rating">
                        <span class="star">★</span>
                        <span>${res.rating}</span>
                    </div>
                    <span>•</span>
                    <span>${res.deliveryTime}</span>
                </div>
                <p class="res-cuisines">${res.cuisines.join(', ')}</p>
                <p class="res-cuisines">${res.location}</p>
            </div>
        </div>
    `).join('');
}

// API-backed Cart Logic
async function syncCart() {
    try {
        const response = await fetch('/api/cart');
        const cart = await response.json();
        if (cartBadge) cartBadge.textContent = cart.length;
    } catch (err) {
        console.error('Cart sync failed:', err);
    }
}

async function addToCart(name) {
    try {
        const response = await fetch('/api/cart', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item: name })
        });
        const data = await response.json();
        if (cartBadge) {
            cartBadge.textContent = data.cart.length;
            cartBadge.classList.add('bounce');
            setTimeout(() => cartBadge.classList.remove('bounce'), 300);
        }
    } catch (err) {
        console.error('Add to cart failed:', err);
    }
}

// Initialize
async function init() {
    document.body.classList.add('loaded');
    
    try {
        await Promise.all([
            loadPromos(),
            loadCategories(),
            loadRestaurants(),
            syncCart()
        ]);
        setStatus(true);
    } catch (err) {
        setStatus(false);
    }

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterText = btn.textContent.toLowerCase();
            let filtered = [...restaurants];
            
            if (filterText.includes('4.0+')) {
                filtered = restaurants.filter(r => r.rating >= 4.0);
            } else if (filterText.includes('fast')) {
                filtered = [...restaurants].sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
            }
            
            renderRestaurants(filtered);
        });
    });
}

document.addEventListener('DOMContentLoaded', init);
window.addToCart = addToCart;

// Mock Data
const PROMOS = [
    {
        id: 1,
        image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/promo_banner_1_1773501766674.png',
        title: '50% OFF'
    },
    {
        id: 2,
        image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/promo_banner_2_1773501859775.png',
        title: 'Items at ₹129'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
        title: 'Free Delivery'
    }
];

const CATEGORIES = [
    { name: 'Biryani', image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/category_biryani_1773501798260.png' },
    { name: 'North Indian', image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/category_north_indian_1773501938162.png' },
    { name: 'Burgers', image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/category_burger_1773501952758.png' },
    { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80' },
    { name: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=300&q=80' },
    { name: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80' },
    { name: 'South Indian', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&q=80' }
];

const RESTAURANTS = [
    {
        id: 1,
        name: 'Pizza Hub',
        image: 'C:/Users/chint/.gemini/antigravity/brain/8427874b-36a8-4155-83cc-5b7e30778b18/restaurant_pizza_hub_1773501817580.png',
        rating: 4.2,
        deliveryTime: '25-30 mins',
        cuisines: ['Pizzas', 'Italian', 'Pastas'],
        location: 'Kukatpally',
        offer: '₹125 OFF ABOVE ₹199'
    },
    {
        id: 2,
        name: 'Burger King',
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
        rating: 4.3,
        deliveryTime: '20-25 mins',
        cuisines: ['Burgers', 'American'],
        location: 'Madhapur',
        offer: 'ITEMS AT ₹129'
    },
    {
        id: 3,
        name: 'Paradise Biryani',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
        rating: 4.1,
        deliveryTime: '35-40 mins',
        cuisines: ['Biryani', 'Hyderabadi', 'North Indian'],
        location: 'Hitech City',
        offer: '60% OFF UPTO ₹120'
    },
    {
        id: 4,
        name: 'The Belgian Waffle',
        image: 'https://images.unsplash.com/photo-1562333428-2d3000f1762d?auto=format&fit=crop&w=800&q=80',
        rating: 4.5,
        deliveryTime: '15-20 mins',
        cuisines: ['Waffles', 'Desserts', 'Beverages'],
        location: 'Jubilee Hills',
        offer: 'FREE DELIVERY'
    },
    {
        id: 5,
        name: 'Subway',
        image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80',
        rating: 4.0,
        deliveryTime: '25-30 mins',
        cuisines: ['Salads', 'Healthy Food', 'Snacks'],
        location: 'Banjara Hills',
        offer: '30% OFF'
    },
    {
        id: 6,
        name: 'KFC',
        image: 'https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?auto=format&fit=crop&w=800&q=80',
        rating: 3.9,
        deliveryTime: '20-25 mins',
        cuisines: ['Burgers', 'Fast Food', 'Snacks'],
        location: 'Gachibowli',
        offer: '₹100 OFF ABOVE ₹399'
    }
];

// DOM Elements
const promoContainer = document.getElementById('promo-carousel');
const categoryContainer = document.getElementById('category-list');
const restaurantGrid = document.getElementById('restaurant-grid');

// Render Promos
function renderPromos() {
    promoContainer.innerHTML = PROMOS.map(promo => `
        <div class="promo-item">
            <img src="${promo.image}" alt="${promo.title}" class="promo-img">
        </div>
    `).join('');
}

// Render Categories
function renderCategories() {
    categoryContainer.innerHTML = CATEGORIES.map(cat => `
        <div class="category-item">
            <div class="category-icon">
                <img src="${cat.image}" alt="${cat.name}" class="category-img">
            </div>
            <p>${cat.name}</p>
        </div>
    `).join('');
}

// Render Restaurants
function renderRestaurants(data) {
    restaurantGrid.innerHTML = data.map(res => `
        <div class="res-card">
            <div class="res-img-container">
                <img src="${res.image}" alt="${res.name}" class="res-img">
                ${res.offer ? `<div class="res-offer-pill">${res.offer}</div>` : ''}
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

// Initialize
function init() {
    // Add small delay to simulate loading or transitions
    setTimeout(() => {
        renderPromos();
        renderCategories();
        renderRestaurants(RESTAURANTS);
    }, 500);

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterText = btn.textContent.toLowerCase();
            let filtered = [...RESTAURANTS];
            
            if (filterText.includes('4.0+')) {
                filtered = RESTAURANTS.filter(r => r.rating >= 4.0);
            } else if (filterText.includes('fast')) {
                filtered = RESTAURANTS.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
            }
            
            renderRestaurants(filtered);
        });
    });
}

document.addEventListener('DOMContentLoaded', init);

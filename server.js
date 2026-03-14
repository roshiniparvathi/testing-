const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;
const LOG_FILE = path.join(__dirname, 'server_debug.log');

// Simple logger
function log(msg) {
    const time = new Date().toISOString();
    const entry = `[${time}] ${msg}\n`;
    console.log(msg);
    fs.appendFileSync(LOG_FILE, entry);
}

log('--- Starting Swiggy Clone Backend ---');

app.use(cors());
app.use(express.json());
app.use('/assets', express.static(path.resolve(__dirname, 'assets')));

// Mock Data
const data = {
    promos: [
        { id: 1, image: 'assets/promo_banner_1_1773501766674.png', title: '50% OFF' },
        { id: 2, image: 'assets/promo_banner_2_1773501859775.png', title: 'Items at ₹129' },
        { id: 3, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', title: 'Free Delivery' }
    ],
    categories: [
        { name: 'Biryani', image: 'assets/category_biryani_1773501798260.png' },
        { name: 'North Indian', image: 'assets/category_north_indian_1773501938162.png' },
        { name: 'Burgers', image: 'assets/category_burger_1773501952758.png' },
        { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80' },
        { name: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=300&q=80' },
        { name: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80' },
        { name: 'South Indian', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&q=80' }
    ],
    restaurants: [
        {
            id: 1,
            name: 'Pizza Hub',
            image: 'assets/restaurant_pizza_hub_1773501817580.png',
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
        }
    ]
};

// Cart Persistence
let cart = [];

// Middlewares for API
app.use((req, res, next) => {
    log(`${req.method} ${req.url}`);
    next();
});

// API Endpoints
app.get('/api/promos', (req, res) => res.json(data.promos));
app.get('/api/categories', (req, res) => res.json(data.categories));
app.get('/api/restaurants', (req, res) => res.json(data.restaurants));
app.get('/api/cart', (req, res) => res.json(cart));
app.post('/api/cart', (req, res) => {
    const { item } = req.body;
    cart.push(item);
    res.status(201).json({ message: 'Item added to cart', cart });
});

// Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'index.html'));
});

// Catch-all static
app.use(express.static(__dirname));

// Error handling
app.use((err, req, res, next) => {
    log(`ERROR: ${err.stack}`);
    res.status(500).send('Something broke!');
});

const server = app.listen(PORT, '0.0.0.0', () => {
    log(`\n🚀 Swiggy Clone Backend is LIVE on port ${PORT}`);
    log(`➜ Local:    http://localhost:${PORT}`);
    log(`➜ API Check: http://localhost:${PORT}/api/restaurants\n`);
});

server.on('error', (err) => {
    log(`SERVER ERROR: ${err}`);
});

process.on('uncaughtException', (err) => {
    log(`UNCAUGHT EXCEPTION: ${err.stack}`);
});

process.on('unhandledRejection', (reason, promise) => {
    log(`UNHANDLED REJECTION at: ${promise} reason: ${reason}`);
});

// Keep process alive if something weird happens
setInterval(() => {
    // Just a heartbeat
}, 10000);

require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Mock Products Data (In memory)
const products = [
    {
        id: 1,
        name: "Minimalist Wireless Headphones",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Premium noise cancellation with 40-hour battery life."
    },
    {
        id: 2,
        name: "Ergonomic Smart Watch",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Track your fitness and stay connected with style."
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b91a603?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Satisfying clicky switches with RGB backlighting."
    },
    {
        id: 4,
        name: "Professional Camera Lens",
        price: 599.99,
        image: "https://images.unsplash.com/photo-1616423664074-907f813a0dbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Capture stunning photos with crystal clear optics."
    },
    {
        id: 5,
        name: "Designer Sunglasses",
        price: 129.50,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "UV protection meet modern fashion."
    },
    {
        id: 6,
        name: "Leather Messenger Bag",
        price: 185.00,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Handcrafted leather for your daily essentials."
    }
];

// API Routes
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/checkout', (req, res) => {
    const { items, total, customer } = req.body;

    // Simulate payment processing delay
    setTimeout(() => {
        // In a real app, integrate Stripe/PayPal here
        console.log(`Processing payment for ${customer.name}: $${total}`);
        res.json({ success: true, message: 'Payment processed successfully', orderId: Math.floor(Math.random() * 100000) });
    }, 1500);
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

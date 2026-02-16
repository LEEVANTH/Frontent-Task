const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const SECRET_KEY = "supersecretkey"; // In production, use environment variable

// Middleware
app.use(cors()); // Allow all origins for dev simplicity
app.use(bodyParser.json());

// Mock Data
let products = [
    {
        id: 1,
        productName: "Wireless Headphones",
        price: 99.99,
        rating: 4.5,
        discount: 10,
        availability: "yes",
        category: "Electronics",
        company: "AudioTech"
    },
    {
        id: 2,
        productName: "Smartphone Stand",
        price: 15.50,
        rating: 4.2,
        discount: 0,
        availability: "yes",
        category: "Accessories",
        company: "StandMaster"
    }
];

// Routes

// Login Endpoint
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    // Simple mock authentication
    if (email && password) {
        // Create a token
        const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '1h' });
        res.json({
            success: true,
            message: "Login successful",
            token: token,
            user: { email, name: "Test User" }
        });
    } else {
        res.status(400).json({ success: false, message: "Email and password are required" });
    }
});

// Register Endpoint
app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;
    if (email && password) {
        res.json({ success: true, message: "Registration successful" });
    } else {
        res.status(400).json({ success: false, message: "Invalid data" });
    }
});

// Get Products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Add Product
app.post('/api/products', (req, res) => {
    const newProduct = req.body;

    // Auto-generate ID (simple max ID + 1)
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id || 0)) + 1 : 1;

    const productToAdd = {
        ...newProduct,
        id: newId
    };

    products.push(productToAdd);
    res.status(201).json(productToAdd);
});

// Delete Product
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = products.length;
    products = products.filter(p => (p.id || p._id) !== id);

    if (products.length < initialLength) {
        res.json({ success: true, message: "Product deleted" });
    } else {
        res.status(404).json({ success: false, message: "Product not found" });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

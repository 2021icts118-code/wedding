const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

const app = express();

// --- MIDDLEWARES ---
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// --- CLOUDINARY CONFIGURATION ---
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// --- MULTER STORAGE ---
const storage = multer.diskStorage({});
const upload = multer({ storage });

// --- MODELS ---
const Dress = require('./models/Dress');
const Order = require('./models/order');

// --- MONGODB CONNECTION ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding')
    .then(() => console.log('✅ MongoDB Connected Successfully!'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));


// 1. ADD DRESS (POST)
app.post('/api/add-dress', upload.single('image'), async (req, res) => {
    try {
        const { name, price, category } = req.body;
        if (!req.file) return res.status(400).json({ message: "No image file uploaded" });

        const result = await cloudinary.uploader.upload(req.file.path, { folder: 'wedding_hub' });

        const newDress = new Dress({
            name,
            price: Number(price),
            category: category || 'Groom',
            imageUrl: result.secure_url
        });

        await newDress.save();
        res.status(201).json({ message: "Dress added successfully!", dress: newDress });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 2. GET ALL DRESSES (GET)
app.get('/api/dresses', async (req, res) => {
    try {
        const dresses = await Dress.find();
        res.status(200).json(dresses);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 3. DELETE DRESS (DELETE)
app.delete('/api/dresses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedDress = await Dress.findByIdAndDelete(id);
        if (!deletedDress) return res.status(404).json({ message: "Dress not found" });
        res.status(200).json({ message: "Dress deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 4. POST ORDER (POST)
app.post('/api/orders', async (req, res) => {
    try {
        const { dressId, customerName, customerPhone, rentDate } = req.body;
        if (!dressId || !customerName || !customerPhone || !rentDate) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // මුලින්ම හැදෙද්දී status එක 'Pending' වෙනවා
        const newOrder = new Order({ dressId, customerName, customerPhone, rentDate, status: 'Pending' });
        await newOrder.save();
        res.status(201).json({ message: "Booking placed successfully!", order: newOrder });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 5. GET ALL ORDERS (GET)
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().populate('dressId').sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 💡 6. UPDATE ORDER STATUS (මෙන්න අලුතින්ම දාපු PUT Route එක)
app.put('/api/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'Pending', 'Approved', 'Completed'

        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
        res.status(200).json({ message: "Status updated successfully!", order: updatedOrder });
    } catch (error) {
        console.error("Update Status Error:", error);
        res.status(500).json({ message: "Server error while updating status" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
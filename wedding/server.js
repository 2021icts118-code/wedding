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
        const { name, price, rentPrice, securityDeposit, category, sizes, color, includedAccessories, description } = req.body;
        
        if (!name || !price) {
            return res.status(400).json({ message: "Name and Price are required." });
        }

        let imageUrl = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, { folder: 'wedding_hub' });
            imageUrl = result.secure_url;
        } else if (req.body.imageUrl) {
            imageUrl = req.body.imageUrl;
        } else {
            return res.status(400).json({ message: "No image file or URL provided" });
        }

        const parsedSizes = typeof sizes === 'string' 
            ? sizes.split(',').map(s => s.trim()).filter(Boolean)
            : (Array.isArray(sizes) ? sizes : ['S', 'M', 'L', 'XL']);

        const parsedAccessories = typeof includedAccessories === 'string'
            ? includedAccessories.split(',').map(a => a.trim()).filter(Boolean)
            : (Array.isArray(includedAccessories) ? includedAccessories : []);

        const newDress = new Dress({
            name,
            price: Number(price),
            rentPrice: rentPrice ? Number(rentPrice) : Number(price),
            securityDeposit: securityDeposit ? Number(securityDeposit) : 0,
            category: category || 'Groom',
            sizes: parsedSizes.length > 0 ? parsedSizes : ['S', 'M', 'L', 'XL'],
            color: color || 'Royal White / Gold',
            includedAccessories: parsedAccessories,
            description: description || '',
            imageUrl,
            isAvailable: true
        });

        await newDress.save();
        res.status(201).json({ message: "Dress added successfully!", dress: newDress });
    } catch (error) {
        console.error("Add Dress Error:", error);
        res.status(500).json({ message: "Server error while adding attire." });
    }
});

// 2. GET ALL DRESSES (GET with optional category & search filter)
app.get('/api/dresses', async (req, res) => {
    try {
        const { category, search } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = new RegExp(`^${category}$`, 'i');
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { color: { $regex: search, $options: 'i' } }
            ];
        }

        const dresses = await Dress.find(query).sort({ createdAt: -1 });
        res.status(200).json(dresses);
    } catch (error) {
        console.error("Get Dresses Error:", error);
        res.status(500).json({ message: "Server error fetching dresses" });
    }
});

// 3. EDIT DRESS (PUT)
app.put('/api/dresses/:id', upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, { folder: 'wedding_hub' });
            updateData.imageUrl = result.secure_url;
        }

        if (updateData.price) updateData.price = Number(updateData.price);
        if (updateData.rentPrice) updateData.rentPrice = Number(updateData.rentPrice);
        if (updateData.securityDeposit) updateData.securityDeposit = Number(updateData.securityDeposit);

        if (typeof updateData.sizes === 'string') {
            updateData.sizes = updateData.sizes.split(',').map(s => s.trim()).filter(Boolean);
        }
        if (typeof updateData.includedAccessories === 'string') {
            updateData.includedAccessories = updateData.includedAccessories.split(',').map(a => a.trim()).filter(Boolean);
        }

        const updatedDress = await Dress.findByIdAndUpdate(id, updateData, { new: true });
        if (!updatedDress) return res.status(404).json({ message: "Dress not found" });

        res.status(200).json({ message: "Dress updated successfully!", dress: updatedDress });
    } catch (error) {
        console.error("Update Dress Error:", error);
        res.status(500).json({ message: "Server error updating dress" });
    }
});

// 4. DELETE DRESS (DELETE)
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

// 5. CHECK AVAILABILITY (GET)
app.get('/api/orders/check-availability', async (req, res) => {
    try {
        const { dressId, startDate, endDate } = req.query;
        if (!dressId || !startDate || !endDate) {
            return res.status(400).json({ available: false, message: "Missing required parameters" });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        const existingBooking = await Order.findOne({
            dressId,
            status: { $nin: ['Cancelled', 'Completed'] },
            $or: [
                {
                    startDate: { $lte: end },
                    endDate: { $gte: start }
                },
                {
                    rentDate: { $gte: start, $lte: end }
                }
            ]
        });

        if (existingBooking) {
            return res.status(200).json({ available: false, message: "Selected dress is already booked for these dates." });
        }

        res.status(200).json({ available: true, message: "Dress is available for selected date range!" });
    } catch (error) {
        console.error("Check Availability Error:", error);
        res.status(500).json({ available: false, message: "Server error checking availability" });
    }
});

// 6. POST ORDER (POST with Date Range & Overlap Check)
app.post('/api/orders', async (req, res) => {
    try {
        const { dressId, customerName, customerPhone, customerNic, startDate, endDate, rentDate, fittingDate, measurements, totalPrice, securityDeposit, notes } = req.body;

        if (!dressId || !customerName || !customerPhone) {
            return res.status(400).json({ message: "Customer Name, Phone, and Attire are required." });
        }

        const bookingStart = startDate ? new Date(startDate) : (rentDate ? new Date(rentDate) : new Date());
        const bookingEnd = endDate ? new Date(endDate) : bookingStart;

        // Check Date Overlap
        const existingBooking = await Order.findOne({
            dressId,
            status: { $nin: ['Cancelled', 'Completed'] },
            $or: [
                {
                    startDate: { $lte: bookingEnd },
                    endDate: { $gte: bookingStart }
                },
                {
                    rentDate: { $gte: bookingStart, $lte: bookingEnd }
                }
            ]
        });

        if (existingBooking) {
            return res.status(400).json({ message: "❌ This attire is already reserved for the chosen date range. Please select different dates." });
        }

        const newOrder = new Order({
            dressId,
            customerName,
            customerPhone,
            customerNic: customerNic || '',
            rentDate: bookingStart,
            startDate: bookingStart,
            endDate: bookingEnd,
            fittingDate: fittingDate ? new Date(fittingDate) : null,
            measurements: measurements || '',
            totalPrice: totalPrice ? Number(totalPrice) : 0,
            securityDeposit: securityDeposit ? Number(securityDeposit) : 0,
            notes: notes || '',
            status: 'Pending'
        });

        await newOrder.save();
        res.status(201).json({ message: "🎉 Rental booking placed successfully!", order: newOrder });
    } catch (error) {
        console.error("Create Order Error:", error);
        res.status(500).json({ message: "Server error creating rental booking." });
    }
});

// 7. GET ALL ORDERS (GET)
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().populate('dressId').sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// 8. UPDATE ORDER STATUS (PUT)
app.put('/api/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'Pending', 'Approved', 'Fitting Scheduled', 'Dispatched', 'Returned', 'Completed', 'Cancelled'

        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        ).populate('dressId');

        if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
        res.status(200).json({ message: "Status updated successfully!", order: updatedOrder });
    } catch (error) {
        console.error("Update Status Error:", error);
        res.status(500).json({ message: "Server error while updating status" });
    }
});

// 9. DASHBOARD ANALYTICS (GET)
app.get('/api/analytics', async (req, res) => {
    try {
        const totalDresses = await Dress.countDocuments();
        const pendingOrders = await Order.countDocuments({ status: 'Pending' });
        const activeRentals = await Order.countDocuments({ status: { $in: ['Approved', 'Fitting Scheduled', 'Dispatched'] } });
        
        const allOrders = await Order.find({ status: { $in: ['Completed', 'Returned', 'Dispatched', 'Approved'] } });
        let totalRevenue = 0;
        allOrders.forEach(ord => {
            totalRevenue += (ord.totalPrice || 0);
        });

        res.status(200).json({
            totalDresses,
            pendingOrders,
            activeRentals,
            totalRevenue
        });
    } catch (error) {
        console.error("Analytics Error:", error);
        res.status(500).json({ message: "Server error getting analytics" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    dressId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dress',
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    customerPhone: {
        type: String,
        required: true
    },
    rentDate: {
        type: Date,
        required: true
    },
    // 💡 මෙන්න මේ status කෑල්ල අලුතින් එකතු කරන්න
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Completed'],
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
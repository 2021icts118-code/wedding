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
    customerNic: {
        type: String,
        default: ''
    },
    rentDate: {
        type: Date
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    fittingDate: {
        type: Date
    },
    measurements: {
        type: String,
        default: ''
    },
    totalPrice: {
        type: Number,
        default: 0
    },
    securityDeposit: {
        type: Number,
        default: 0
    },
    notes: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Fitting Scheduled', 'Dispatched', 'Returned', 'Completed', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
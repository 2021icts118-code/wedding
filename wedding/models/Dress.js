const mongoose = require('mongoose');

const dressSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    rentPrice: {
        type: Number
    },
    securityDeposit: {
        type: Number,
        default: 0
    },
    category: {
        type: String,
        enum: ['Groom', 'Bride', 'Bridesmaid', 'Accessories', 'Guest'],
        default: 'Groom'
    },
    sizes: {
        type: [String],
        default: ['M', 'L', 'XL']
    },
    color: {
        type: String,
        default: 'Royal White / Gold'
    },
    includedAccessories: {
        type: [String],
        default: []
    },
    description: {
        type: String,
        default: ''
    },
    imageUrl: {
        type: String,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Dress', dressSchema);
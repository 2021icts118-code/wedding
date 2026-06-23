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
    category: {
        type: String,
        enum: ['Groom', 'Bride', 'Guest', 'Bridesmaid'] // Meka optional
    },
    description: {
        type: String
    },
    imageUrl: {
        type: String // Danata meka thiyagamu, passe api image upload ekata meka use karanawa
    }
}, { timestamps: true }); // Meken dress eka add karapu welawa auto save wenawa

module.exports = mongoose.model('Dress', dressSchema);
const mongoose = require('mongoose');
require('dotenv').config();
const Dress = require('../models/Dress');

// Category -> curated images list (Unsplash & Cloudinary examples)
const IMAGE_BANK = {
  Groom: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1521335629791-ce4aec67dd9d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520975917536-9e5a3a6a9d19?auto=format&fit=crop&w=800&q=80',
    'https://res.cloudinary.com/du87ucxvr/image/upload/v1778608966/wedding_dresses/cbctourow7zhjechcc8m.jpg'
  ],
  Bride: [
    'https://images.unsplash.com/photo-1520975698514-6f4b2f9d9fbb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    'https://res.cloudinary.com/du87ucxvr/image/upload/v1781108492/wedding_dresses/xndju7irqelnreirrqpa.webp'
  ],
  Bridesmaid: [
    'https://images.unsplash.com/photo-1520975681913-3a6a79f9b6f4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80'
  ],
  Accessories: [
    'https://images.unsplash.com/photo-1526178612023-5f0d41f4f6b1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1515548210805-2f3b0d2b3d7c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1523293835662-5f0efb2a40a1?auto=format&fit=crop&w=800&q=80'
  ],
  Guest: [
    'https://images.unsplash.com/photo-1520975665399-0c4a2b2c8b5b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520975743577-1b8b7d7d3d9e?auto=format&fit=crop&w=800&q=80'
  ]
};

function pickImageFor(dress) {
  const cat = dress.category || 'Guest';
  const bank = IMAGE_BANK[cat] || IMAGE_BANK['Guest'];
  // deterministic hash from name to index
  const name = (dress.name || '') + (dress._id || '');
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum = (sum * 31 + name.charCodeAt(i)) >>> 0;
  const idx = sum % bank.length;
  return bank[idx];
}

async function assignImages() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for image assignment...');

  const dresses = await Dress.find();
  console.log(`Found ${dresses.length} dresses.`);

  let updated = 0;
  for (const d of dresses) {
    const newUrl = pickImageFor(d);
    if (d.imageUrl !== newUrl) {
      await Dress.findByIdAndUpdate(d._id, { imageUrl: newUrl });
      console.log(`Updated ${d._id}: set image to ${newUrl}`);
      updated++;
    }
  }

  console.log(`Completed. Updated ${updated} records.`);
  await mongoose.disconnect();
}

assignImages().catch(err => { console.error('Error:', err); process.exit(1); });

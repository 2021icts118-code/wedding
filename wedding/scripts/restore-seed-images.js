const mongoose = require('mongoose');
require('dotenv').config();
const Dress = require('../models/Dress');
const seedData = require('./seed-data');

async function restoreImages() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for restore...');

  let updated = 0;
  for (const s of seedData) {
    try {
      const name = s.name.trim();
      const dress = await Dress.findOne({ name: { $regex: `^${escapeRegExp(name)}$`, $options: 'i' } });
      if (!dress) {
        console.log(`No match for seeded name: ${name}`);
        continue;
      }
      if (dress.imageUrl !== s.imageUrl) {
        await Dress.findByIdAndUpdate(dress._id, { imageUrl: s.imageUrl });
        console.log(`Updated ${dress._id} (${dress.name}) -> ${s.imageUrl}`);
        updated++;
      }
    } catch (err) {
      console.error('Error updating for seed item', s.name, err);
    }
  }

  console.log(`Done. Updated ${updated} dresses.`);
  await mongoose.disconnect();
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

restoreImages().catch(err => { console.error(err); process.exit(1); });

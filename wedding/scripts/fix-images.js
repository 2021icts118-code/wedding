const mongoose = require('mongoose');
require('dotenv').config();
const Dress = require('../models/Dress');

async function fixImages() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');

  const dresses = await Dress.find().lean();
  const map = new Map();
  dresses.forEach(d => {
    const key = d.imageUrl || '';
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(d);
  });

  const duplicates = [];
  for (const [url, arr] of map.entries()) {
    if (!url) continue;
    if (arr.length > 1) duplicates.push({ url, items: arr });
  }

  console.log(`Found ${duplicates.length} duplicated image groups.`);

  // generate plenty of unique placeholder images
  const replacements = Array.from({length:100}, (_,i) => `https://picsum.photos/seed/unique-${Date.now()}-${i}/800/600`);
  let replIndex = 0;
  const updates = [];

  for (const group of duplicates) {
    // keep first, update the rest
    for (let i = 1; i < group.items.length; i++) {
      if (replIndex >= replacements.length) {
        console.warn('No more replacement images available. Stopping early.');
        break;
      }
      const doc = group.items[i];
      const newUrl = replacements[replIndex++];
      updates.push({ id: doc._id, old: doc.imageUrl, newUrl });
    }
  }

  console.log(`Preparing to update ${updates.length} documents.`);

  for (const u of updates) {
    await Dress.findByIdAndUpdate(u.id, { imageUrl: u.newUrl });
    console.log(`Updated ${u.id}: ${u.old} -> ${u.newUrl}`);
  }

  console.log('Image replacement complete.');
  mongoose.disconnect();
}

fixImages().catch(err => {
  console.error('Error in fixImages:', err);
  process.exit(1);
});

const mongoose = require('mongoose');
require('dotenv').config();
const Dress = require('../models/Dress');
const seedData = require('./seed-data');

const IMAGE_BANK = {
  Groom: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1521335629791-ce4aec67dd9d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520975917536-9e5a3a6a9d19?auto=format&fit=crop&w=800&q=80'
  ],
  Bride: [
    'https://images.unsplash.com/photo-1520975698514-6f4b2f9d9fbb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80'
  ],
  Bridesmaid: [
    'https://images.unsplash.com/photo-1520975681913-3a6a79f9b6f4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80'
  ],
  Accessories: [
    'https://images.unsplash.com/photo-1526178612023-5f0d41f4f6b1?auto=format&fit=crop&w=800&q=80'
  ],
  Guest: [
    'https://images.unsplash.com/photo-1520975665399-0c4a2b2c8b5b?auto=format&fit=crop&w=800&q=80'
  ]
};

function pickImageFor(dress) {
  const cat = dress.category || 'Guest';
  const bank = IMAGE_BANK[cat] || IMAGE_BANK['Guest'];
  const name = (dress.name || '') + (dress._id || '');
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum = (sum * 31 + name.charCodeAt(i)) >>> 0;
  const idx = sum % bank.length;
  return bank[idx];
}

function checkUrl(url, timeout = 5000) {
  return new Promise((resolve) => {
    try {
      const lib = url.startsWith('https') ? require('https') : require('http');
      const req = lib.request(url, { method: 'HEAD', timeout }, (res) => {
        const ok = res.statusCode >= 200 && res.statusCode < 400;
        res.resume();
        resolve(ok);
      });
      req.on('error', () => resolve(false));
      req.on('timeout', () => { req.destroy(); resolve(false); });
      req.end();
    } catch (err) {
      resolve(false);
    }
  });
}

async function restoreFromSeed(name) {
  const s = seedData.find(x => x.name.toLowerCase().trim() === name.toLowerCase().trim());
  return s ? s.imageUrl : null;
}

async function run() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB (replace broken images)...');

  const dresses = await Dress.find();
  let replaced = 0;
  for (const d of dresses) {
    const url = d.imageUrl;
    if (!url) {
      // choose seed or bank
      const seed = await restoreFromSeed(d.name);
      const newUrl = seed || pickImageFor(d);
      await Dress.findByIdAndUpdate(d._id, { imageUrl: newUrl });
      console.log(`Blank image for ${d._id} (${d.name}) -> ${newUrl}`);
      replaced++;
      continue;
    }

    const ok = await checkUrl(url);
    if (!ok) {
      const seed = await restoreFromSeed(d.name);
      const newUrl = seed || pickImageFor(d);
      await Dress.findByIdAndUpdate(d._id, { imageUrl: newUrl });
      console.log(`Replaced broken image for ${d._id} (${d.name}) -> ${newUrl}`);
      replaced++;
    }
  }

  console.log(`Done. Replaced ${replaced} images.`);
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });

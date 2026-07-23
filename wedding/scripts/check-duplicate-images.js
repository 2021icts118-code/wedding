const mongoose = require('mongoose');
require('dotenv').config();
const Dress = require('../models/Dress');

async function checkDuplicates() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
  await mongoose.connect(mongoUri);
  const dresses = await Dress.find().lean();
  const map = new Map();
  dresses.forEach(d => {
    const key = d.imageUrl || '';
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(d);
  });
  let totalGroups = 0;
  for (const [url, arr] of map.entries()) {
    if (!url) continue;
    if (arr.length > 1) {
      totalGroups++;
      console.log(`${url} => ${arr.length} items`);
    }
  }
  if (totalGroups === 0) console.log('No duplicate imageUrl groups found.');
  else console.log(`Found ${totalGroups} duplicate groups.`);
  mongoose.disconnect();
}

checkDuplicates().catch(err => { console.error(err); process.exit(1); });

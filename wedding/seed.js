const mongoose = require('mongoose');
require('dotenv').config();

const Dress = require('./models/Dress');

const sampleAttires = [
  // ==================== 1. GROOM (10 Items) ====================
  {
    name: "Royal Golden Kandyan Nilame Outfit",
    price: 95000,
    rentPrice: 35000,
    securityDeposit: 15000,
    category: "Groom",
    color: "Royal Ivory & Gold Threadwork",
    sizes: ["M", "L", "XL", "Custom Fit"],
    includedAccessories: ["Royal Crown (Thoppiya)", "Golden Sword (Kastane)", "Velvet Embroidered Jacket", "Silk Mul-Wetiya"],
    description: "Authentic traditional Kandyan Nilame attire hand-embroidered with 24k gold threads, perfect for royal Sinhala weddings.",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Italian Midnight Navy Groom Tuxedo",
    price: 75000,
    rentPrice: 28000,
    securityDeposit: 10000,
    category: "Groom",
    color: "Midnight Navy & Satin Black",
    sizes: ["S", "M", "L", "XL", "XXL"],
    includedAccessories: ["Satin Bowtie", "Silk Pocket Square", "Adjustable Trousers", "Garment Bag"],
    description: "Slim-fit Italian wool tuxedo featuring peak satin lapels, ideal for evening reception celebrations.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Classic Charcoal 3-Piece Groom Suit",
    price: 60000,
    rentPrice: 22000,
    securityDeposit: 8000,
    category: "Groom",
    color: "Charcoal Grey & Silver",
    sizes: ["M", "L", "XL"],
    includedAccessories: ["Silver Silk Vest", "Matching Tie", "Cufflinks Set"],
    description: "Sophisticated 3-piece tailoring with double vent back and premium wool blend for maximum comfort.",
    imageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Velvet Royal Maroon Sherwani Set",
    price: 85000,
    rentPrice: 30000,
    securityDeposit: 12000,
    category: "Groom",
    color: "Deep Maroon & Antique Gold",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Embroidered Stole (Dupatta)", "Silk Churidar Trousers", "Matching Turban (Safah)"],
    description: "Hand-embellished royal maroon velvet sherwani with zardosi threadwork for grand Hindu ceremonies.",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Pure White Satin Formal Wedding Suit",
    price: 68000,
    rentPrice: 25000,
    securityDeposit: 9000,
    category: "Groom",
    color: "Pure White & Silver Accents",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["White Satin Tie", "Vest", "Silver Lapel Pin"],
    description: "Pristine white wedding suit with subtle sheen satin lapels, designed for church and beach weddings.",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Heritage Bronze Nilame Attire",
    price: 90000,
    rentPrice: 34000,
    securityDeposit: 14000,
    category: "Groom",
    color: "Heritage Bronze & Gold",
    sizes: ["M", "L", "XL", "Custom Fit"],
    includedAccessories: ["Bronze Crown", "Kastane Sword", "Royal Velvet Jacket"],
    description: "Traditional heritage Sri Lankan Nilame attire with bronze brocade and gold detailing.",
    imageUrl: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Slim Fit Emerald Green Groom Tuxedo",
    price: 78000,
    rentPrice: 29000,
    securityDeposit: 10000,
    category: "Groom",
    color: "Emerald Green & Black Satin",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Black Bowtie", "Emerald Pocket Square"],
    description: "Modern luxury tuxedo in deep emerald velvet finish, providing an ultra-stylish wedding look.",
    imageUrl: "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Double-Breasted Black Velvet Groom Blazer",
    price: 65000,
    rentPrice: 24000,
    securityDeposit: 8000,
    category: "Groom",
    color: "Jet Black Velvet",
    sizes: ["M", "L", "XL"],
    includedAccessories: ["Gold Button Accent Set", "Black Trousers"],
    description: "Classic double-breasted tuxedo jacket crafted from soft plush velvet with gold buttons.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Champagne Gold Indo-Western Sherwani",
    price: 82000,
    rentPrice: 31000,
    securityDeposit: 11000,
    category: "Groom",
    color: "Champagne Gold & Pearl",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Matching Dupatta", "Silk Pants"],
    description: "Modern Indo-Western fusion suit featuring asymmetric cut and crystal button details.",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Classic Black Tie Peak-Lapel Tuxedo",
    price: 70000,
    rentPrice: 26000,
    securityDeposit: 9000,
    category: "Groom",
    color: "Classic Black & Satin",
    sizes: ["S", "M", "L", "XL", "XXL"],
    includedAccessories: ["Black Satin Cummerbund", "Bowtie", "Cufflinks"],
    description: "Timeless black-tie tuxedo ensemble designed for formal ballrooms and evening banquets.",
    imageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },

  // ==================== 2. BRIDE (10 Items) ====================
  {
    name: "Kanchipuram Red Zari Silk Bridal Saree",
    price: 120000,
    rentPrice: 45000,
    securityDeposit: 20000,
    category: "Bride",
    color: "Deep Crimson Red & Pure Gold",
    sizes: ["Custom Fit"],
    includedAccessories: ["Stitched Designer Blouse", "Gold Zari Border Veil", "Traditional Waist Belt"],
    description: "Pure Kanchipuram silk saree handwoven with temple zari motifs and heavy bridal pallu.",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Royal White Lace Cathedral Bridal Gown",
    price: 150000,
    rentPrice: 50000,
    securityDeposit: 25000,
    category: "Bride",
    color: "Ivory White & Pearl Beads",
    sizes: ["S", "M", "L", "Custom Fit"],
    includedAccessories: ["10ft Cathedral Lace Veil", "Voluminous Petticoat", "Pearl Headpiece"],
    description: "Exquisite A-line western bridal dress adorned with French lace, hand-sewn pearls, and illusion back.",
    imageUrl: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Emerald Green & Gold Silk Wedding Saree",
    price: 85000,
    rentPrice: 32000,
    securityDeposit: 12000,
    category: "Bride",
    color: "Emerald Green & Gold",
    sizes: ["Custom Fit"],
    includedAccessories: ["Heavy Embroidered Blouse", "Gold Belt (Odiyanam)"],
    description: "Rich emerald green south silk saree designed for traditional Hindu wedding ceremonies & receptions.",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Deep Crimson Bridal Velvet Lehenga Set",
    price: 140000,
    rentPrice: 48000,
    securityDeposit: 22000,
    category: "Bride",
    color: "Crimson Red & Antique Gold",
    sizes: ["S", "M", "L", "Custom Fit"],
    includedAccessories: ["Double Net Dupatta", "Embroidered Blouse", "Heavy Skirt"],
    description: "Heavy bridal lehenga with full zardosi metallic embroidery and double net veil drapery.",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Pure Ivory Silk Kandyan Osari Saree",
    price: 110000,
    rentPrice: 42000,
    securityDeposit: 18000,
    category: "Bride",
    color: "Pure Ivory & Silver Threadwork",
    sizes: ["Custom Fit"],
    includedAccessories: ["Neryathiya (Frill)", "Matching Blouse Piece", "Head Veil"],
    description: "Traditional Kandyan bridal Osari woven with silver thread motifs and hand-cut lace borders.",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Vintage Champagne Mermaid Bridal Dress",
    price: 135000,
    rentPrice: 46000,
    securityDeposit: 20000,
    category: "Bride",
    color: "Champagne & Blush Pink",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Short Fingertip Veil", "Satin Hanger Bag"],
    description: "Figure-hugging mermaid silhouette gown with sweetheart neckline and 3D floral appliqués.",
    imageUrl: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Soft Peach Georgette Designer Bridal Saree",
    price: 78000,
    rentPrice: 28000,
    securityDeposit: 10000,
    category: "Bride",
    color: "Soft Peach & Rose Gold",
    sizes: ["Custom Fit"],
    includedAccessories: ["Sequined Blouse Piece", "Pearl Border Veil"],
    description: "Lightweight peach georgette saree featuring intricate mirror work and rose gold borders.",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Off-Shoulder Satin Ballgown Wedding Dress",
    price: 160000,
    rentPrice: 52000,
    securityDeposit: 25000,
    category: "Bride",
    color: "Royal Pearl White",
    sizes: ["S", "M", "L", "Custom Fit"],
    includedAccessories: ["Royal Hoop Skirt", "Satin Gloves", "Tiara"],
    description: "Dramatic ballgown wedding dress with off-the-shoulder neckline, pockets, and sweeping train.",
    imageUrl: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Royal Blue Brocade Temple Silk Saree",
    price: 90000,
    rentPrice: 34000,
    securityDeposit: 12000,
    category: "Bride",
    color: "Royal Blue & Pure Zari",
    sizes: ["Custom Fit"],
    includedAccessories: ["Stitched Heavy Blouse", "Temple Jewelry Belt"],
    description: "Majestic royal blue silk saree woven with traditional peacock zari brocade across the body.",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Traditional Gold Embroidered Bridal Osari",
    price: 105000,
    rentPrice: 39000,
    securityDeposit: 15000,
    category: "Bride",
    color: "Metallic Gold & Ivory",
    sizes: ["Custom Fit"],
    includedAccessories: ["Custom Osari Frills", "Gold Pearl Head Veil"],
    description: "Hand-crafted Sri Lankan Osari with gold bullion thread embroidery and scalloped lace edgings.",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },

  // ==================== 3. BRIDESMAID (10 Items) ====================
  {
    name: "Rose Gold Sequined Bridesmaid Dress",
    price: 40000,
    rentPrice: 15000,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Rose Gold & Champagne",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Satin Sash", "Dress Cover Bag"],
    description: "Floor-length sequin bridesmaid gown with elegant V-neckline and inner satin lining.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Pastel Pink Soft Silk Bridesmaid Saree",
    price: 32000,
    rentPrice: 12000,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Soft Pink & Silver Zari",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Matching Designer Blouse Piece"],
    description: "Lightweight pastel pink silk saree with delicate silver borders, ideal for bridesmaid groups.",
    imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Lavender Chiffon Floor-Length Gown",
    price: 38000,
    rentPrice: 14000,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Soft Lavender Purple",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Chiffon Wrap Stole"],
    description: "Pleated chiffon A-line dress with halter neck and flowy romantic skirt.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Sage Green Satin Bridesmaid Dress",
    price: 42000,
    rentPrice: 16000,
    securityDeposit: 6000,
    category: "Bridesmaid",
    color: "Sage Green Satin",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Waist Tie Ribbon"],
    description: "Luxurious sage green cowl-neck satin slip dress for modern bridal parties.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Dusty Blue Embroidered Organza Saree",
    price: 35000,
    rentPrice: 13000,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Dusty Blue & Silver",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Stitched Blouse"],
    description: "Translucent organza saree featuring delicate floral thread embroidery.",
    imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Burgundy Velvet Bridesmaid Gown",
    price: 45000,
    rentPrice: 17000,
    securityDeposit: 6000,
    category: "Bridesmaid",
    color: "Rich Burgundy",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Matching Belt"],
    description: "Sophisticated long-sleeve velvet gown ideal for evening & winter weddings.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Champagne Satin Slip Bridesmaid Dress",
    price: 39000,
    rentPrice: 14500,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Champagne Gold",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Garment Bag"],
    description: "Minimalist champagne silk-satin dress with side slit detail.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Mint Green Net Saree with Pearl Border",
    price: 34000,
    rentPrice: 12500,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Mint Green & Pearl",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Pearl Blouse Piece"],
    description: "Soft net saree with hand-attached pearl bead trim across border.",
    imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Coral Peach A-Line Bridesmaid Dress",
    price: 36000,
    rentPrice: 13500,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Coral Peach",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Matching Brooch"],
    description: "Charming coral peach chiffon outfit featuring sweetheart illusion neck.",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Royal Navy Blue Silk Bridesmaid Saree",
    price: 36000,
    rentPrice: 13000,
    securityDeposit: 5000,
    category: "Bridesmaid",
    color: "Navy Blue & Gold Border",
    sizes: ["S", "M", "L"],
    includedAccessories: ["Stitched Blouse"],
    description: "Elegant navy silk saree designed for uniform bridesmaid troupe styling.",
    imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },

  // ==================== 4. ACCESSORIES (10 Items) ====================
  {
    name: "Royal Bridal Temple Jewelry & Crown Set",
    price: 55000,
    rentPrice: 18000,
    securityDeposit: 10000,
    category: "Accessories",
    color: "Antique Gold & Ruby Red",
    sizes: ["Adjustable Fit"],
    includedAccessories: ["Choker Necklace", "Long Haram Chain", "Nethi Chutti (Maang Tikka)", "Jhumka Earrings", "Bangles Set"],
    description: "22k gold plated antique temple jewelry set crafted with ruby red stones and pearl drops.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Groom Luxury Silk Tie & Cufflink Set",
    price: 12000,
    rentPrice: 4500,
    securityDeposit: 2000,
    category: "Accessories",
    color: "Champagne Gold & Onyx",
    sizes: ["One Size"],
    includedAccessories: ["Silk Tie", "Pocket Square", "Silver Cufflinks", "Gold Lapel Pin"],
    description: "Premium Jacquard silk tie set designed to complement any groom or groomsman suit.",
    imageUrl: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Antique Kundan Bridal Choker & Matha Patti Set",
    price: 48000,
    rentPrice: 16000,
    securityDeposit: 8000,
    category: "Accessories",
    color: "Emerald Green & Uncut Kundan",
    sizes: ["Adjustable"],
    includedAccessories: ["Heavy Choker", "Matha Patti", "Nath (Nose Ring)", "Earrings"],
    description: "Traditional Royal Rajasthan Kundan choker set embedded with emerald green glass beads.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Handcrafted Golden Nilame Sword (Kastane)",
    price: 40000,
    rentPrice: 15000,
    securityDeposit: 10000,
    category: "Accessories",
    color: "Polished Gold & Lion Scabbard",
    sizes: ["Standard Royal Length"],
    includedAccessories: ["Velvet Belt Sheath"],
    description: "Authentic ceremonial Kastane sword with carved lion hilt for traditional Nilame grooms.",
    imageUrl: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Cathedral Length 12ft Pearl Embroidered Veil",
    price: 25000,
    rentPrice: 8500,
    securityDeposit: 3000,
    category: "Accessories",
    color: "Ivory White Tulle",
    sizes: ["12ft Cathedral Length"],
    includedAccessories: ["Metal Hair Comb"],
    description: "Soft tulle cathedral bridal veil scattered with hand-fixed freshwater pearl beads.",
    imageUrl: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Regal Gold Kandyan Royal Crown (Thoppiya)",
    price: 35000,
    rentPrice: 12000,
    securityDeposit: 5000,
    category: "Accessories",
    color: "Gold & Maroon Velvet",
    sizes: ["Adjustable Cushion"],
    includedAccessories: ["Protective Storage Box"],
    description: "Traditional four-cornered velvet and metallic thread embroidered Kandyan crown.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Crystal Bridal Tiara & Hair Comb Set",
    price: 22000,
    rentPrice: 7500,
    securityDeposit: 3000,
    category: "Accessories",
    color: "Silver & Austrian Crystal",
    sizes: ["One Size"],
    includedAccessories: ["Matching Hair Pins"],
    description: "High-sparkle Austrian rhinestones tiara for western bridal hairstyles.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Onyx Black & Gold Pocket Watch & Brooch Set",
    price: 18000,
    rentPrice: 6000,
    securityDeposit: 3000,
    category: "Accessories",
    color: "Onyx Black & Gold",
    sizes: ["Standard"],
    includedAccessories: ["Vintage Chain", "Lapel Chain Brooch"],
    description: "Classic vintage mechanical pocket watch with gold chain for groom vest styling.",
    imageUrl: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Traditional Bridal Gold Waistband (Odiyanam)",
    price: 30000,
    rentPrice: 10000,
    securityDeposit: 5000,
    category: "Accessories",
    color: "Antique Temple Gold",
    sizes: ["Adjustable Chain"],
    includedAccessories: ["Velvet Pouch"],
    description: "Structured gold belt designed to hold bridal saree pleats firmly in place.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Designer Pearl & Crystal Bridal Clutch Bag",
    price: 20000,
    rentPrice: 6500,
    securityDeposit: 2500,
    category: "Accessories",
    color: "Ivory Pearl & Silver Chain",
    sizes: ["Compact Clutch"],
    includedAccessories: ["Detachable Shoulder Chain"],
    description: "Hand-beaded evening clutch bag for brides to hold essentials.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },

  // ==================== 5. GUEST (10 Items) ====================
  {
    name: "Modern Linen Beige Guest Suit Set",
    price: 42000,
    rentPrice: 16000,
    securityDeposit: 5000,
    category: "Guest",
    color: "Soft Beige & Off-White",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Leather Belt", "Printed Silk Pocket Square"],
    description: "Breathable linen-blend 2-piece suit perfect for outdoor destination weddings and warm weather receptions.",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Classic Navy Blue Blazer & Chino Combo",
    price: 38000,
    rentPrice: 14000,
    securityDeposit: 4000,
    category: "Guest",
    color: "Navy Blue & Khaki",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Woven Leather Belt", "Pocket Square"],
    description: "Smart-casual wedding guest outfit combining a tailored navy jacket with beige trousers.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Olive Green Slim Fit Cocktail Suit",
    price: 45000,
    rentPrice: 17000,
    securityDeposit: 5000,
    category: "Guest",
    color: "Olive Green & Black Lapel",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Black Bowtie", "Pocket Square"],
    description: "Contemporary green suit tailored for evening cocktail events and receptions.",
    imageUrl: "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Soft Sky Blue Linen Summer Wedding Suit",
    price: 40000,
    rentPrice: 15000,
    securityDeposit: 5000,
    category: "Guest",
    color: "Sky Blue & White",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Silk Tie", "Pocket Square"],
    description: "Refreshing light blue summer suit designed for garden or beach wedding guest attire.",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Royal Wine Red Velvet Dinner Jacket",
    price: 48000,
    rentPrice: 18000,
    securityDeposit: 6000,
    category: "Guest",
    color: "Wine Red & Satin Black",
    sizes: ["M", "L", "XL"],
    includedAccessories: ["Black Trousers", "Satin Bowtie"],
    description: "Statement velvet blazer for formal wedding banquets and gala dinners.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Light Grey Checkered Tweed Suit",
    price: 44000,
    rentPrice: 16500,
    securityDeposit: 5000,
    category: "Guest",
    color: "Light Grey Checkered",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Matching Vest", "Knit Tie"],
    description: "Vintage-inspired checkered pattern suit offering a distinguished guest appearance.",
    imageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Pastel Yellow Kurta & Waistcoat Set",
    price: 32000,
    rentPrice: 12000,
    securityDeposit: 4000,
    category: "Guest",
    color: "Pastel Yellow & Gold",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Silk Pajama Pants", "Embroidered Vest"],
    description: "Comfortable traditional ethnic guest outfit for Mehendi & Sangeet ceremonies.",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Tailored Charcoal Grey Guest Blazer",
    price: 36000,
    rentPrice: 13500,
    securityDeposit: 4000,
    category: "Guest",
    color: "Charcoal Grey",
    sizes: ["S", "M", "L", "XL"],
    includedAccessories: ["Patterned Tie"],
    description: "Versatile charcoal jacket suitable for traditional or western wedding ceremonies.",
    imageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Muted Brown Vintage Double-Breasted Suit",
    price: 46000,
    rentPrice: 17500,
    securityDeposit: 5000,
    category: "Guest",
    color: "Muted Brown & Cognac",
    sizes: ["M", "L", "XL"],
    includedAccessories: ["Silk Scarf", "Pocket Square"],
    description: "Retro double-breasted suit providing a distinctive retro gentleman aesthetic.",
    imageUrl: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  },
  {
    name: "Classic Black Notch-Lapel Guest Suit",
    price: 40000,
    rentPrice: 15000,
    securityDeposit: 4000,
    category: "Guest",
    color: "Classic Black",
    sizes: ["S", "M", "L", "XL", "XXL"],
    includedAccessories: ["Black Tie", "White Pocket Square"],
    description: "Standard formal black suit suitable for all official wedding occasions.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true
  }
];

async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wedding';
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB for 50-item seeding...");

    await Dress.deleteMany({});
    console.log("Cleared existing dress inventory.");

    const inserted = await Dress.insertMany(sampleAttires);
    console.log(`🎉 SUCCESS! Seeded ${inserted.length} total items (10 items per category) into MongoDB!`);

    mongoose.disconnect();
    console.log("Database connection closed.");
  } catch (err) {
    console.error("Seeding Error:", err);
    process.exit(1);
  }
}

seedDatabase();

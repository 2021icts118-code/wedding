"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddDress() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [rentPrice, setRentPrice] = useState('');
    const [securityDeposit, setSecurityDeposit] = useState('');
    const [category, setCategory] = useState('Groom');
    const [color, setColor] = useState('');
    const [description, setDescription] = useState('');
    const [sizes, setSizes] = useState<string[]>(['M', 'L', 'XL']);
    const [includedAccessories, setIncludedAccessories] = useState('');
    
    const [image, setImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const availableSizeOptions = ['S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'];

    const handleSizeToggle = (size: string) => {
        if (sizes.includes(size)) {
            setSizes(sizes.filter(s => s !== size));
        } else {
            setSizes([...sizes, size]);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        if (!name || (!price && !rentPrice) || (!image && !imageUrl)) {
            setMessage("❌ Please complete all required fields and upload an image.");
            setLoading(false);
            return;
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price || rentPrice);
        formData.append('rentPrice', rentPrice || price);
        formData.append('securityDeposit', securityDeposit || '0');
        formData.append('category', category);
        formData.append('color', color || 'Royal White / Gold');
        formData.append('description', description);
        formData.append('sizes', sizes.join(','));
        formData.append('includedAccessories', includedAccessories);

        if (image) {
            formData.append('image', image);
        } else if (imageUrl) {
            formData.append('imageUrl', imageUrl);
        }

        try {
            const response = await axios.post('http://localhost:5000/api/add-dress', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.status === 201) {
                setMessage("✨ Attire added to hire catalog successfully!");
                setTimeout(() => router.push('/'), 1800);
            }
        } catch (error: any) {
            console.error("Error adding dress:", error);
            setMessage(error.response?.data?.message || "❌ Failed to add attire. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col">
            {/* Header / Navbar */}
            <nav className="bg-stone-950/80 backdrop-blur-md border-b border-stone-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link href="/" className="text-xl font-serif font-bold tracking-wide text-amber-400 flex items-center gap-2">
                        ✨ Vavuniya <span className="text-stone-100">Wedding Hub</span>
                    </Link>
                    <Link 
                        href="/"
                        className="text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300 border border-amber-500/30 px-3.5 py-1.5 rounded-full transition"
                    >
                        ← Back to Catalog
                    </Link>
                </div>
            </nav>

            <main className="flex-grow max-w-4xl w-full mx-auto px-6 py-10">
                <div className="mb-8 text-center">
                    <span className="text-amber-500 text-xs font-bold uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                        Admin Inventory Studio
                    </span>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-100 mt-3 mb-2">
                        Add New Attire to Rental Collection
                    </h1>
                    <p className="text-stone-400 text-sm max-w-lg mx-auto">
                        List luxury bridal gowns, groom suits, tuxedos, and wedding accessories for customer hire.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="bg-stone-950/70 backdrop-blur-xl border border-stone-800 p-8 rounded-2xl shadow-2xl space-y-6">
                    {message && (
                        <div className={`p-4 rounded-xl text-sm font-semibold text-center border ${
                            message.startsWith('✨') 
                                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40' 
                                : 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                        }`}>
                            {message}
                        </div>
                    )}

                    {/* Section 1: Basic Info */}
                    <div className="space-y-4">
                        <h2 className="text-amber-400 text-xs uppercase tracking-widest font-bold border-b border-stone-800 pb-2">
                            1. Attire Details
                        </h2>
                        
                        <div>
                            <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                Attire Name / Title *
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Royal Golden Kandyan Nilame Outfit / Italian Navy Groom Suit"
                                className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                    Category *
                                </label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                >
                                    <option value="Groom">🤵 Groom Suit / Tuxedo / Nilame</option>
                                    <option value="Bride">👰 Bridal Dress / Saree / Gown</option>
                                    <option value="Bridesmaid">✨ Bridesmaid Outfit</option>
                                    <option value="Accessories">👑 Jewelry / Veil / Crown / Tie</option>
                                    <option value="Guest">👔 Guest / Bestman Attire</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                    Primary Color / Style
                                </label>
                                <input
                                    type="text"
                                    value={color}
                                    onChange={(e) => setColor(e.target.value)}
                                    placeholder="e.g. Deep Emerald & Gold Embroidery"
                                    className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Rental Pricing */}
                    <div className="space-y-4 pt-2">
                        <h2 className="text-amber-400 text-xs uppercase tracking-widest font-bold border-b border-stone-800 pb-2">
                            2. Rental & Deposit Pricing
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                    Rental Price (LKR / Event) *
                                </label>
                                <input
                                    type="number"
                                    value={rentPrice}
                                    onChange={(e) => {
                                        setRentPrice(e.target.value);
                                        if(!price) setPrice(e.target.value);
                                    }}
                                    placeholder="e.g. 25000"
                                    className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                    Full Outfit Value (LKR)
                                </label>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="e.g. 75000"
                                    className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                    Refundable Deposit (LKR)
                                </label>
                                <input
                                    type="number"
                                    value={securityDeposit}
                                    onChange={(e) => setSecurityDeposit(e.target.value)}
                                    placeholder="e.g. 10000"
                                    className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Sizes & Accessories */}
                    <div className="space-y-4 pt-2">
                        <h2 className="text-amber-400 text-xs uppercase tracking-widest font-bold border-b border-stone-800 pb-2">
                            3. Sizes & Included Rental Items
                        </h2>

                        <div>
                            <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                Available Sizes
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableSizeOptions.map(sz => {
                                    const active = sizes.includes(sz);
                                    return (
                                        <button
                                            type="button"
                                            key={sz}
                                            onClick={() => handleSizeToggle(sz)}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                                                active 
                                                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20' 
                                                    : 'bg-stone-900 text-stone-400 border border-stone-800 hover:border-stone-700'
                                            }`}
                                        >
                                            {sz}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                Included Rental Accessories (Comma Separated)
                            </label>
                            <input
                                type="text"
                                value={includedAccessories}
                                onChange={(e) => setIncludedAccessories(e.target.value)}
                                placeholder="e.g. Vest, Bowtie, Pocket Square, Cufflinks, Garment Bag"
                                className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                Description / Fabric Details
                            </label>
                            <textarea
                                rows={3}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="e.g. Crafted with pure silk fabric, features hand-sewn gold lace and adjustable inner lining."
                                className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                            />
                        </div>
                    </div>

                    {/* Section 4: Image Upload */}
                    <div className="space-y-4 pt-2">
                        <h2 className="text-amber-400 text-xs uppercase tracking-widest font-bold border-b border-stone-800 pb-2">
                            4. High-Resolution Attire Image
                        </h2>

                        <div>
                            <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                                Upload Photo File *
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="w-full text-xs text-stone-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-500/20 file:text-amber-300 hover:file:bg-amber-500/30 file:cursor-pointer cursor-pointer border border-stone-800 rounded-xl p-2"
                            />
                        </div>

                        <div className="text-center text-xs text-stone-500 uppercase tracking-wider font-semibold">
                            — Or Provide Direct Image URL —
                        </div>

                        <div>
                            <input
                                type="text"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://images.unsplash.com/photo-..."
                                className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 text-stone-100 rounded-xl p-3 text-sm focus:outline-none transition"
                            />
                        </div>

                        {(imagePreview || imageUrl) && (
                            <div className="mt-4 border border-amber-500/30 p-2 rounded-2xl bg-stone-900/50 flex justify-center">
                                <img
                                    src={imagePreview || imageUrl}
                                    alt="Attire Preview"
                                    className="max-h-64 rounded-xl object-contain"
                                />
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-base rounded-xl shadow-xl shadow-amber-500/10 transition transform active:scale-[0.99] disabled:opacity-50"
                    >
                        {loading ? 'Publishing to Rental Collection...' : '✨ Add Attire to Hire Catalog'}
                    </button>
                </form>
            </main>
        </div>
    );
}
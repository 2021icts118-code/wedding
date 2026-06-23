"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AddDress() {
    const router = useRouter();

    // Form එකේ data store කරන්න states
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Groom');
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Photo එක තෝරගත්තම Preview එකක් පෙන්වන්න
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

    // Form එක Submit කරද්දී Backend එකට data යවන්න
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        if (!name || !price || !image) {
            setMessage("Please fill all fields and select an image.");
            setLoading(false);
            return;
        }

        // Backend එක FormData බලාපොරොත්තු වන නිසා ඒ විදියට හදන්න ඕනේ
        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price);
        formData.append('category', category);
        formData.append('image', image);

        try {
            // Backend එකේ '/api/add-dress' (POST) route එකට data යවනවා
            const response = await axios.post('http://localhost:5000/api/add-dress', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.status === 201) {
                setMessage("✅ Dress added successfully!");
                // සාර්ථක වුණාම Home page (/) එකට redirect කරනවා
                setTimeout(() => router.push('/'), 2000);
            }
        } catch (error) {
            console.error("Error adding dress:", error);
            setMessage("❌ Failed to add dress. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin: Add New Wedding Dress</h1>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md border border-gray-100 flex flex-col gap-6">

                {/* Status Message */}
                {message && (
                    <p className={`p-4 rounded-lg text-center font-medium ${message.startsWith('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message}
                    </p>
                )}

                {/* Dress Name */}
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Dress/Suit Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Luxury Golden Saree, Blue Groom Suit"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Price & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Price (Rs.)</label>
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="e.g., 25000"
                            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-300"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-300"
                            required
                        >
                            <option value="Groom">Groom</option>
                            <option value="Bride">Bride</option>
                            <option value="Bridesmaid">Bridesmaid</option>
                        </select>
                    </div>
                </div>

                {/* Image Upload & Preview */}
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Dress Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        required
                    />
                    {imagePreview && (
                        <div className="mt-4 border-2 border-dashed border-gray-200 p-2 rounded-lg">
                            <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                        </div>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 text-white rounded-lg font-bold text-lg transition ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                    {loading ? 'Adding Dress... (Please Wait)' : 'Add Dress to Collection'}
                </button>
            </form>
        </main>
    );
}
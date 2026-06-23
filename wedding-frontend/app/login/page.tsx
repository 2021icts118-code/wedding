"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        // 💡 දැනට සරලව සයිට් එක ඇතුළේම Username & Password චෙක් කිරීම
        // ඔයාට කැමති නමක් සහ පාස්වර්ඩ් එකක් මෙතනට දෙන්න පුළුවන්
        if (username === 'admin' && password === 'admin123') {
            // ලොගින් එක සාර්ථක නම් browser එකේ තාවකාලිකව මතක තබා ගන්නවා
            localStorage.setItem('isAdminLoggedIn', 'true');
            router.push('/'); // කෙලින්ම හෝම් පේජ් එකට යවනවා
        } else {
            setError('❌ Invalid username or password!');
        }
    };

    return (
        <div className="min-h-screen bg-stone-50 flex flex-col justify-center items-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-md w-full">

                <h2 className="text-3xl font-serif font-bold text-center text-slate-900 mb-2">
                    Admin <span className="text-amber-600">Login</span>
                </h2>
                <p className="text-gray-500 text-sm text-center mb-6">Vavuniya Wedding Hub Control Panel</p>

                {error && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm text-center mb-4 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-500"
                            placeholder="Enter admin username"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-500"
                            placeholder="Enter admin password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg text-sm mt-2 transition-colors shadow-md"
                    >
                        Login as Admin
                    </button>
                </form>

                <div className="text-center mt-6">
                    <Link href="/" className="text-sm text-amber-600 hover:underline font-medium">
                        ← Back to Home
                    </Link>
                </div>

            </div>
        </div>
    );
}
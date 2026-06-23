"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Order {
    _id: string;
    customerName: string;
    customerPhone: string;
    rentDate: string;
    status?: string; // 'Pending' | 'Approved' | 'Completed'
    dressId: {
        name: string;
        price: number;
        imageUrl: string;
    } | null;
}

export default function ViewOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isAdmin, setIsAdmin] = useState(false);

    const fetchOrders = () => {
        axios.get('http://localhost:5000/api/orders')
            .then(res => setOrders(res.data))
            .catch(err => console.log("Error fetching orders:", err));
    };

    useEffect(() => {
        fetchOrders();
        // ඇඩ්මින් කෙනෙක්ද කියලා බලනවා
        const loggedIn = localStorage.getItem('isAdminLoggedIn');
        if (loggedIn === 'true') {
            setIsAdmin(true);
        }
    }, []);

    // 💡 STATUS එක UPDATE කරන FUNCTION එක
    const handleStatusChange = async (orderId: string, newStatus: string) => {
        try {
            const response = await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
                status: newStatus
            });
            if (response.status === 200) {
                // පිටුව refresh කරන්නේ නැතුව ඩේටා ටික විතරක් වෙනස් කරනවා
                setOrders(orders.map(order => order._id === orderId ? { ...order, status: newStatus } : order));
            }
        } catch (error) {
            console.error("Error updating status:", error);
            alert("❌ Failed to update booking status.");
        }
    };

    // Status එකට ගැලපෙන පාට බජ් (Badge colors) හදන එක
    const getStatusStyle = (status: string = 'Pending') => {
        switch (status) {
            case 'Approved': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Completed': return 'bg-green-50 text-green-700 border-green-200';
            default: return 'bg-gray-50 text-gray-600 border-gray-200'; // Pending
        }
    };

    return (
        <div className="min-h-screen bg-stone-50 text-gray-800">

            {/* NAVBAR */}
            <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-serif font-bold text-slate-900">
                        Vavuniya <span className="text-amber-600">Wedding Hub</span>
                    </h1>
                    <div className="flex gap-6 items-center">
                        <Link href="/" className="font-medium text-amber-600 hover:text-amber-700 text-sm">← Back to Home</Link>
                    </div>
                </div>
            </nav>

            {/* DASHBOARD CONTENT */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Booking Dashboard</h2>
                    <p className="text-gray-500 text-sm">Manage client rentals and custom wedding dress reservations.</p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                        <p className="text-gray-400 font-medium">No bookings placed yet.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider">
                                        <th className="px-6 py-4">Client Details</th>
                                        <th className="px-6 py-4">Attire Item</th>
                                        <th className="px-6 py-4">Rent Date</th>
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {orders.map((order) => (
                                        <tr key={order._id} className="hover:bg-slate-50/50 transition-colors">

                                            {/* Customer Details */}
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-slate-800 capitalize">{order.customerName}</div>
                                                <div className="text-xs text-gray-400 mt-0.5">{order.customerPhone}</div>
                                            </td>

                                            {/* Dress Details */}
                                            <td className="px-6 py-4">
                                                {order.dressId ? (
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={order.dressId.imageUrl}
                                                            alt={order.dressId.name}
                                                            className="w-10 h-12 object-contain bg-gray-50 rounded border border-gray-100 p-0.5"
                                                        />
                                                        <span className="font-medium text-slate-700 capitalize">{order.dressId.name}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-red-400 text-xs italic">Deleted Dress</span>
                                                )}
                                            </td>

                                            {/* Date */}
                                            <td className="px-6 py-4 font-medium text-slate-600">
                                                {new Date(order.rentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                            </td>

                                            {/* Price */}
                                            <td className="px-6 py-4 font-bold text-slate-800">
                                                {order.dressId ? `LKR ${order.dressId.price.toLocaleString()}` : '-'}
                                            </td>

                                            {/* Status / Dropdown */}
                                            <td className="px-6 py-4 text-center">
                                                {isAdmin ? (
                                                    // 💡 ඇඩ්මින් ලොග් වෙලා ඉන්නවා නම් විතරක් වෙනස් කරන්න පුළුවන් ලස්සන Dropdown එකක් පෙන්වනවා
                                                    <select
                                                        value={order.status || 'Pending'}
                                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                        className={`px-3 py-1.5 rounded-full text-xs font-bold border focus:outline-none transition-all cursor-pointer ${getStatusStyle(order.status)}`}
                                                    >
                                                        <option value="Pending">⏳ Pending</option>
                                                        <option value="Approved">✨ Approved</option>
                                                        <option value="Completed">✅ Completed</option>
                                                    </select>
                                                ) : (
                                                    // සාමාන්‍ය කෙනෙක් බලද්දී වෙනස් කරන්න බැරි නිකන්ම Badge එකක් විතරක් පෙන්වනවා
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(order.status)}`}>
                                                        {order.status || 'Pending'}
                                                    </span>
                                                )}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>

        </div>
    );
}
"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Order {
    _id: string;
    customerName: string;
    customerPhone: string;
    customerNic?: string;
    rentDate?: string;
    startDate?: string;
    endDate?: string;
    fittingDate?: string;
    measurements?: string;
    totalPrice?: number;
    securityDeposit?: number;
    notes?: string;
    status?: string; // 'Pending' | 'Approved' | 'Fitting Scheduled' | 'Dispatched' | 'Returned' | 'Completed' | 'Cancelled'
    dressId: {
        _id: string;
        name: string;
        price: number;
        rentPrice?: number;
        category?: string;
        imageUrl: string;
    } | null;
}

interface Analytics {
    totalDresses: number;
    pendingOrders: number;
    activeRentals: number;
    totalRevenue: number;
}

export default function ViewOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
    const [analytics, setAnalytics] = useState<Analytics>({ totalDresses: 0, pendingOrders: 0, activeRentals: 0, totalRevenue: 0 });
    
    const [isAdmin, setIsAdmin] = useState(false);
    const [selectedTab, setSelectedTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const fetchOrders = () => {
        axios.get('http://localhost:5000/api/orders')
            .then(res => {
                setOrders(res.data);
                setFilteredOrders(res.data);
            })
            .catch(err => console.error("Error fetching orders:", err));
    };

    const fetchAnalytics = () => {
        axios.get('http://localhost:5000/api/analytics')
            .then(res => setAnalytics(res.data))
            .catch(err => console.error("Error fetching analytics:", err));
    };

    useEffect(() => {
        fetchOrders();
        fetchAnalytics();
        const loggedIn = localStorage.getItem('isAdminLoggedIn');
        if (loggedIn === 'true') {
            setIsAdmin(true);
        }
    }, []);

    // Filter Logic
    useEffect(() => {
        let result = orders;

        if (selectedTab !== 'All') {
            result = result.filter(o => (o.status || 'Pending').toLowerCase() === selectedTab.toLowerCase());
        }

        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            result = result.filter(o => 
                (o.customerName || '').toLowerCase().includes(q) ||
                (o.customerPhone || '').toLowerCase().includes(q) ||
                (o.customerNic || '').toLowerCase().includes(q) ||
                (o.dressId?.name || '').toLowerCase().includes(q)
            );
        }

        setFilteredOrders(result);
    }, [selectedTab, searchQuery, orders]);

    const handleStatusChange = async (orderId: string, newStatus: string) => {
        try {
            const response = await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
                status: newStatus
            });
            if (response.status === 200) {
                setOrders(orders.map(order => order._id === orderId ? { ...order, status: newStatus } : order));
                fetchAnalytics();
            }
        } catch (error) {
            console.error("Error updating status:", error);
            alert("❌ Failed to update rental booking status.");
        }
    };

    const getStatusStyle = (status: string = 'Pending') => {
        switch (status) {
            case 'Approved': 
                return 'bg-amber-950/60 text-amber-300 border-amber-500/40';
            case 'Fitting Scheduled': 
                return 'bg-purple-950/60 text-purple-300 border-purple-500/40';
            case 'Dispatched': 
                return 'bg-blue-950/60 text-blue-300 border-blue-500/40';
            case 'Returned': 
                return 'bg-teal-950/60 text-teal-300 border-teal-500/40';
            case 'Completed': 
                return 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40';
            case 'Cancelled': 
                return 'bg-rose-950/60 text-rose-300 border-rose-500/40';
            default: 
                return 'bg-stone-900 text-stone-300 border-stone-700'; // Pending
        }
    };

    // Format phone number for WhatsApp link
    const formatWhatsAppLink = (phone: string, customerName: string) => {
        let cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.startsWith('0')) {
            cleanPhone = '94' + cleanPhone.substring(1);
        }
        const text = encodeURIComponent(`Hello ${customerName}, regarding your wedding dress rental from Vavuniya Wedding Hub:`);
        return `https://wa.me/${cleanPhone}?text=${text}`;
    };

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">

            {/* NAVBAR */}
            <nav className="bg-stone-950/80 backdrop-blur-xl border-b border-stone-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link href="/" className="text-xl font-serif font-bold text-stone-100 flex items-center gap-2">
                        💍 Vavuniya <span className="text-amber-500">Wedding Hub</span>
                    </Link>
                    <div className="flex gap-4 items-center">
                        <Link href="/add-dress" className="bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold transition">
                            + Add Attire
                        </Link>
                        <Link href="/" className="text-xs font-semibold uppercase tracking-wider text-stone-400 hover:text-white transition">
                            ← Back to Catalog
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-10 flex-grow space-y-8">
                
                {/* Header Title */}
                <div>
                    <span className="text-amber-500 text-xs font-bold uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                        Admin Rental Studio
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-100 mt-2">
                        Rental Bookings Control Center
                    </h2>
                    <p className="text-stone-400 text-sm">
                        Track customer orders, fitting appointments, rental date periods, and status updates.
                    </p>
                </div>

                {/* ANALYTICS SUMMARY METRICS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div className="bg-stone-900/80 border border-stone-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-xl font-bold">
                            👑
                        </div>
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Total Inventory</span>
                            <span className="text-2xl font-bold text-stone-100">{analytics.totalDresses} Items</span>
                        </div>
                    </div>

                    <div className="bg-stone-900/80 border border-stone-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xl font-bold">
                            ✨
                        </div>
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Active Rentals</span>
                            <span className="text-2xl font-bold text-purple-300">{analytics.activeRentals} Active</span>
                        </div>
                    </div>

                    <div className="bg-stone-900/80 border border-stone-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl font-bold">
                            ⏳
                        </div>
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Pending Requests</span>
                            <span className="text-2xl font-bold text-amber-400">{analytics.pendingOrders} Pending</span>
                        </div>
                    </div>

                    <div className="bg-stone-900/80 border border-stone-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl font-bold">
                            💰
                        </div>
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Rental Revenue</span>
                            <span className="text-xl font-bold text-emerald-400">LKR {analytics.totalRevenue.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* SEARCH & FILTER TABS */}
                <div className="bg-stone-900/70 border border-stone-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-wrap gap-2 w-full md:w-auto">
                        {['All', 'Pending', 'Approved', 'Fitting Scheduled', 'Dispatched', 'Returned', 'Completed', 'Cancelled'].map((statusTab) => (
                            <button
                                key={statusTab}
                                onClick={() => setSelectedTab(statusTab)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                                    selectedTab === statusTab 
                                        ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold' 
                                        : 'bg-stone-950 text-stone-400 border border-stone-800 hover:text-stone-200'
                                }`}
                            >
                                {statusTab}
                            </button>
                        ))}
                    </div>

                    <input
                        type="text"
                        placeholder="Search client name, phone, NIC, or attire..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full md:w-72 bg-stone-950 border border-stone-800 text-stone-100 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-amber-500"
                    />
                </div>

                {/* ORDERS TABLE */}
                {filteredOrders.length === 0 ? (
                    <div className="bg-stone-900/40 border border-stone-800 rounded-2xl p-16 text-center text-stone-500">
                        <span className="text-3xl block mb-2">📋</span>
                        <p>No rental orders match your filter criteria.</p>
                    </div>
                ) : (
                    <div className="bg-stone-900/70 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-stone-950 text-amber-400 text-[11px] font-bold uppercase tracking-wider border-b border-stone-800">
                                        <th className="px-6 py-4">Client Details</th>
                                        <th className="px-6 py-4">Attire Item</th>
                                        <th className="px-6 py-4">Rental Period & Fitting</th>
                                        <th className="px-6 py-4">Pricing Breakdown</th>
                                        <th className="px-6 py-4 text-center">Rental Pipeline Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-800/80 text-xs">
                                    {filteredOrders.map((order) => {
                                        const startDateStr = order.startDate || order.rentDate;
                                        const formattedStart = startDateStr ? new Date(startDateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A';
                                        const formattedEnd = order.endDate ? new Date(order.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : formattedStart;
                                        const formattedFitting = order.fittingDate ? new Date(order.fittingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null;

                                        return (
                                            <tr key={order._id} className="hover:bg-stone-900/50 transition-colors">
                                                
                                                {/* Customer Details */}
                                                <td className="px-6 py-4 space-y-1">
                                                    <div className="font-bold text-stone-100 text-sm capitalize">{order.customerName}</div>
                                                    <div className="text-amber-400/90 font-medium flex items-center gap-2">
                                                        <span>📞 {order.customerPhone}</span>
                                                        <a 
                                                            href={formatWhatsAppLink(order.customerPhone, order.customerName)} 
                                                            target="_blank" 
                                                            rel="noopener noreferrer"
                                                            className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold transition"
                                                        >
                                                            WhatsApp 💬
                                                        </a>
                                                    </div>
                                                    {order.customerNic && (
                                                        <div className="text-[10px] text-stone-400">NIC: {order.customerNic}</div>
                                                    )}
                                                </td>

                                                {/* Dress Item */}
                                                <td className="px-6 py-4">
                                                    {order.dressId ? (
                                                        <div className="flex items-center gap-3">
                                                            <img
                                                                src={order.dressId.imageUrl}
                                                                alt={order.dressId.name}
                                                                className="w-12 h-14 object-contain bg-stone-950 rounded-xl border border-stone-800 p-1"
                                                            />
                                                            <div>
                                                                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 block">
                                                                    {order.dressId.category || "Attire"}
                                                                </span>
                                                                <span className="font-semibold text-stone-200 capitalize">{order.dressId.name}</span>
                                                                {order.measurements && (
                                                                    <div className="text-[10px] text-stone-400 mt-0.5 line-clamp-1">
                                                                        📏 {order.measurements}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <span className="text-rose-400 text-xs italic">Deleted Inventory Item</span>
                                                    )}
                                                </td>

                                                {/* Dates */}
                                                <td className="px-6 py-4 space-y-1">
                                                    <div className="font-medium text-stone-200">
                                                        🗓️ {formattedStart} ➔ {formattedEnd}
                                                    </div>
                                                    {formattedFitting && (
                                                        <div className="text-[10px] font-bold text-purple-400 bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded inline-block">
                                                            🪡 Fitting: {formattedFitting}
                                                        </div>
                                                    )}
                                                </td>

                                                {/* Price */}
                                                <td className="px-6 py-4 space-y-1">
                                                    <div className="font-bold text-amber-400 text-sm">
                                                        LKR {(order.totalPrice || order.dressId?.price || 0).toLocaleString()}
                                                    </div>
                                                    {order.securityDeposit ? (
                                                        <div className="text-[10px] text-stone-400">
                                                            Deposit: LKR {order.securityDeposit.toLocaleString()}
                                                        </div>
                                                    ) : null}
                                                </td>

                                                {/* Pipeline Status Selector */}
                                                <td className="px-6 py-4 text-center">
                                                    {isAdmin ? (
                                                        <select
                                                            value={order.status || 'Pending'}
                                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border focus:outline-none cursor-pointer transition ${getStatusStyle(order.status)}`}
                                                        >
                                                            <option value="Pending">⏳ Pending Approval</option>
                                                            <option value="Approved">✨ Approved</option>
                                                            <option value="Fitting Scheduled">🪡 Fitting Scheduled</option>
                                                            <option value="Dispatched">🚚 Dispatched / Rented Out</option>
                                                            <option value="Returned">🔄 Returned & Inspected</option>
                                                            <option value="Completed">✅ Rental Completed</option>
                                                            <option value="Cancelled">❌ Cancelled</option>
                                                        </select>
                                                    ) : (
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(order.status)}`}>
                                                            {order.status || 'Pending'}
                                                        </span>
                                                    )}
                                                </td>

                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
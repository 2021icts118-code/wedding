"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Dress {
  _id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

export default function Home() {
  const [dresses, setDresses] = useState<Dress[]>([]);
  const [filteredDresses, setFilteredDresses] = useState<Dress[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // 💡 Admin කෙනෙක් ලොග් වෙලාද ඉන්නේ කියලා බලන state එක
  const [isAdmin, setIsAdmin] = useState(false);

  // Booking Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [rentDate, setRentDate] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const fetchDresses = () => {
    axios.get('http://localhost:5000/api/dresses')
      .then(res => {
        setDresses(res.data);
        setFilteredDresses(res.data);
        setSelectedCategory('All');
      })
      .catch(err => console.log("Error fetching dresses:", err));
  };

  useEffect(() => {
    fetchDresses();
    // 💡 සයිට් එක ලෝඩ් වෙද්දී ඇඩ්මින් ලොග් වෙලාද ඉන්නේ කියලා browser එකෙන් චෙක් කරනවා
    const loggedIn = localStorage.getItem('isAdminLoggedIn');
    if (loggedIn === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Logout වෙනකොට මතකය අයින් කරන Function එක
  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    setIsAdmin(false);
    window.location.reload(); // පිටුව රිෆ්‍රෙෂ් කරනවා
  };

  const filterCategory = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredDresses(dresses);
    } else {
      const filtered = dresses.filter(dress => {
        const dressCat = dress.category ? dress.category.toLowerCase() : '';
        return dressCat === category.toLowerCase();
      });
      setFilteredDresses(filtered);
    }
  };

  const handleDeleteDress = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        const response = await axios.delete(`http://localhost:5000/api/dresses/${id}`);
        if (response.status === 200) {
          alert("🗑️ Dress deleted successfully!");
          fetchDresses();
        }
      } catch (error) {
        console.error("Error deleting dress:", error);
        alert("❌ Failed to delete dress.");
      }
    }
  };

  const openBookingModal = (dress: Dress) => {
    setSelectedDress(dress);
    setIsModalOpen(true);
    setBookingMessage('');
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/orders', {
        dressId: selectedDress?._id,
        customerName,
        customerPhone,
        rentDate
      });
      if (response.status === 201) {
        setBookingMessage('✅ Booking placed successfully!');
        setCustomerName('');
        setCustomerPhone('');
        setRentDate('');
        setTimeout(() => setIsModalOpen(false), 2000);
      }
    } catch (error) {
      setBookingMessage('❌ Failed to place booking.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800">

      {/* NAVBAR */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-slate-900 tracking-wide">
            Vavuniya <span className="text-amber-600">Wedding Hub</span>
          </h1>
          <div className="flex gap-4 items-center">

            <Link href="/" className="font-medium text-amber-600 hover:text-amber-700 text-sm">Home</Link>

            {/* 💡 ඇඩ්මින් ලොග් වී ඇත්නම් විතරක් Dashboard සහ Logout පෙන්වීම */}
            {isAdmin ? (
              <>
                <Link href="/add-dress" className="font-medium text-gray-600 hover:text-slate-900 text-sm">Add Dress</Link>
                <Link href="/view-orders" className="font-medium text-gray-600 hover:text-slate-900 text-sm">View Bookings</Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition"
                >
                  Logout 🔒
                </button>
              </>
            ) : (
              // ඇඩ්මින් කෙනෙක් නෙමෙයි නම් Login බටන් එක පෙන්වීම
              <Link href="/login" className="bg-slate-950 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition">
                Admin Login 🔓
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* HERO BANNER */}
      <header className="relative bg-slate-900 text-white py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552')] bg-cover bg-center"></div>
        <div className="relative max-w-3xl mx-auto z-10">
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase block mb-3">Premium Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">Find Your Perfect Match For The Big Day</h2>
          <p className="text-gray-300 text-lg mb-8 font-light">Explore premium groom suits, bridal sarees, and luxury bridesmaid attire.</p>
        </div>
      </header>

      {/* CATEGORY FILTER */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex justify-center gap-4 border-b border-gray-200 pb-4">
          {['All', 'Groom', 'Bride', 'Bridesmaid'].map((cat) => (
            <button
              key={cat}
              onClick={() => filterCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${selectedCategory === cat ? 'bg-amber-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredDresses.map((dress) => (
            <div key={dress._id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col group">

              {/* Image Container */}
              <div className="relative overflow-hidden h-72 bg-gray-50 flex items-center justify-center p-2">
                <img src={dress.imageUrl} alt={dress.name} className="w-full h-full object-contain group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {dress.category || "Unassigned"}
                </span>
              </div>

              {/* Details Content */}
              <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 capitalize mb-1 group-hover:text-amber-600 transition">{dress.name}</h3>
                  <p className="text-xl font-bold text-slate-900 mt-2">LKR {dress.price.toLocaleString()}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => openBookingModal(dress)}
                    className="w-full bg-slate-50 text-slate-800 border border-slate-200 py-2.5 rounded-lg font-medium text-sm hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300"
                  >
                    Rent Now
                  </button>

                  {/* 💡 ඇඩ්මින් ලොග් වෙලා ඉන්නවා නම් විතරක් Delete බටන් එක පෙන්වීම */}
                  {isAdmin && (
                    <button
                      onClick={() => handleDeleteDress(dress._id, dress.name)}
                      className="w-full bg-red-50 text-red-600 border border-red-200 py-2 rounded-lg font-medium text-sm hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 flex items-center justify-center gap-1"
                    >
                      🗑️ Delete Dress
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* BOOKING POPUP MODAL */}
      {isModalOpen && selectedDress && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 text-xl font-bold">✕</button>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Book Your Attire</h3>
            <p className="text-sm text-gray-500 mb-4">You are renting: <span className="font-semibold text-amber-600 capitalize">{selectedDress.name}</span></p>

            {bookingMessage && (
              <p className={`p-3 rounded-lg text-sm text-center mb-4 ${bookingMessage.startsWith('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>{bookingMessage}</p>
            )}

            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Your Name</label>
                <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full p-2.5 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Phone Number</label>
                <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full p-2.5 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Renting Date</label>
                <input type="date" value={rentDate} onChange={(e) => setRentDate(e.target.value)} className="w-full p-2.5 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <button type="submit" disabled={bookingLoading} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2.5 rounded-lg text-sm mt-2 transition">
                {bookingLoading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
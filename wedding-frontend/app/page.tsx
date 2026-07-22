"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Dress {
  _id: string;
  name: string;
  price: number;
  rentPrice?: number;
  securityDeposit?: number;
  category: string;
  sizes?: string[];
  color?: string;
  includedAccessories?: string[];
  description?: string;
  imageUrl: string;
  isAvailable?: boolean;
}

export default function Home() {
  const [dresses, setDresses] = useState<Dress[]>([]);
  const [filteredDresses, setFilteredDresses] = useState<Dress[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isAdmin, setIsAdmin] = useState(false);

  // Booking Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNic, setCustomerNic] = useState('');
  
  const [selectedSize, setSelectedSize] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [fittingDate, setFittingDate] = useState('');
  const [measurements, setMeasurements] = useState('');
  const [notes, setNotes] = useState('');

  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const fetchDresses = () => {
    axios.get('http://localhost:5000/api/dresses')
      .then(res => {
        setDresses(res.data);
        setFilteredDresses(res.data);
      })
      .catch(err => console.error("Error fetching dresses:", err));
  };

  useEffect(() => {
    fetchDresses();
    const loggedIn = localStorage.getItem('isAdminLoggedIn');
    if (loggedIn === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Filter handlers
  useEffect(() => {
    let result = dresses;

    if (selectedCategory !== 'All') {
      result = result.filter(d => (d.category || '').toLowerCase() === selectedCategory.toLowerCase());
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(d => 
        (d.name || '').toLowerCase().includes(q) ||
        (d.color || '').toLowerCase().includes(q) ||
        (d.description || '').toLowerCase().includes(q)
      );
    }

    setFilteredDresses(result);
  }, [selectedCategory, searchQuery, dresses]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    setIsAdmin(false);
    window.location.reload();
  };

  const handleDeleteDress = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}" from inventory?`)) {
      try {
        const response = await axios.delete(`http://localhost:5000/api/dresses/${id}`);
        if (response.status === 200) {
          alert("🗑️ Attire removed successfully!");
          fetchDresses();
        }
      } catch (error) {
        console.error("Error deleting dress:", error);
        alert("❌ Failed to delete attire.");
      }
    }
  };

  const openBookingModal = (dress: Dress) => {
    setSelectedDress(dress);
    setSelectedSize(dress.sizes?.[0] || 'M');
    
    // Default start date tomorrow, end date 3 days later
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const threeDaysLater = new Date(tomorrow);
    threeDaysLater.setDate(threeDaysLater.getDate() + 2);

    setStartDate(tomorrow.toISOString().split('T')[0]);
    setEndDate(threeDaysLater.toISOString().split('T')[0]);
    
    setIsModalOpen(true);
    setBookingMessage('');
  };

  // Days & Pricing calculation
  const calculateRentalPeriod = () => {
    const dailyRate = selectedDress?.rentPrice || selectedDress?.price || 0;
    const deposit = selectedDress?.securityDeposit || 0;
    if (!startDate || !endDate) return { days: 1, subtotal: dailyRate, deposit };
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diffTime = Math.abs(e.getTime() - s.getTime());
    const days = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1);
    return {
      days,
      subtotal: dailyRate * days,
      deposit
    };
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDress) return;
    setBookingLoading(true);
    setBookingMessage('');

    const calc = calculateRentalPeriod();
    const grandTotal = calc.subtotal + calc.deposit;

    try {
      const response = await axios.post('http://localhost:5000/api/orders', {
        dressId: selectedDress._id,
        customerName,
        customerPhone,
        customerNic,
        startDate,
        endDate,
        fittingDate,
        measurements: selectedSize ? `Size: ${selectedSize}. ${measurements}` : measurements,
        totalPrice: grandTotal,
        securityDeposit: calc.deposit,
        notes
      });

      if (response.status === 201) {
        setBookingMessage('🎉 Booking placed successfully! We will contact you for fitting.');
        setCustomerName('');
        setCustomerPhone('');
        setCustomerNic('');
        setMeasurements('');
        setNotes('');
        setTimeout(() => setIsModalOpen(false), 2200);
      }
    } catch (error: any) {
      setBookingMessage(error.response?.data?.message || '❌ Failed to place booking.');
    } finally {
      setBookingLoading(false);
    }
  };

  const rentalCalc = calculateRentalPeriod();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      
      {/* NAVBAR */}
      <nav className="bg-stone-950/80 backdrop-blur-xl border-b border-stone-800/80 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">💍</span>
            <div>
              <h1 className="text-xl font-serif font-bold text-stone-100 tracking-wide group-hover:text-amber-400 transition">
                Vavuniya <span className="text-amber-500">Wedding Hub</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                Luxury Suit & Bridal Hire Studio
              </p>
            </div>
          </Link>

          <div className="flex gap-4 items-center">
            {isAdmin ? (
              <>
                <Link 
                  href="/add-dress" 
                  className="bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold transition"
                >
                  + Add Attire
                </Link>
                <Link 
                  href="/view-orders" 
                  className="bg-stone-900 text-stone-200 hover:text-white border border-stone-800 px-3.5 py-1.5 rounded-full text-xs font-bold transition"
                >
                  📋 Rental Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-rose-950/50 text-rose-300 border border-rose-500/30 px-3 py-1 rounded-full text-xs font-bold hover:bg-rose-900 transition"
                >
                  Logout 🔒
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold px-4 py-2 rounded-full text-xs transition shadow-lg shadow-amber-500/10"
              >
                Admin Login 🔓
              </Link>
            )}
          </div>

        </div>
      </nav>

      {/* HERO BANNER */}
      <header className="relative bg-stone-950 py-20 px-6 text-center overflow-hidden border-b border-stone-800/60">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-transparent"></div>

        <div className="relative max-w-4xl mx-auto z-10 space-y-6">
          <span className="text-amber-400 text-xs font-bold tracking-[0.25em] uppercase bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block">
            Vavuniya's Premier Attire Hire Collection
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-stone-100 leading-tight">
            Rent Luxury Wedding Suits & Gowns for Your Big Day
          </h2>
          <p className="text-stone-300 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            High-end groom tuxedos, traditional Nilame outfits, bridal sarees, and bridesmaid attire with custom fitting options.
          </p>

          {/* QUICK SEARCH & FILTER BAR */}
          <div className="pt-6 max-w-2xl mx-auto">
            <div className="bg-stone-900/90 backdrop-blur-xl border border-stone-800 p-2.5 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
              <input
                type="text"
                placeholder="Search attire name, color, or style..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-grow bg-stone-950 border border-stone-800 text-stone-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-stone-950 border border-stone-800 text-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Groom">🤵 Groom Suits</option>
                <option value="Bride">👰 Bridal Attire</option>
                <option value="Bridesmaid">✨ Bridesmaid</option>
                <option value="Accessories">👑 Accessories</option>
                <option value="Guest">👔 Guest / Bestman</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* CATEGORY PILLS */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { id: 'All', label: '✨ All Collection' },
            { id: 'Groom', label: '🤵 Groom Suits & Nilame' },
            { id: 'Bride', label: '👰 Bridal Sarees & Gowns' },
            { id: 'Bridesmaid', label: '✨ Bridesmaid Attire' },
            { id: 'Accessories', label: '👑 Jewelry & Accessories' },
            { id: 'Guest', label: '👔 Guest & Bestman' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-semibold text-xs transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-stone-900/80 text-stone-400 border border-stone-800 hover:border-stone-700 hover:text-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT CATALOG GRID */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex-grow">
        {filteredDresses.length === 0 ? (
          <div className="bg-stone-900/40 border border-stone-800 rounded-2xl p-16 text-center space-y-3">
            <span className="text-4xl">👑</span>
            <h3 className="text-xl font-serif text-stone-300">No Attire Found</h3>
            <p className="text-stone-500 text-sm">Try adjusting your category or search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredDresses.map((dress) => {
              const rentalRate = dress.rentPrice || dress.price;
              return (
                <div
                  key={dress._id}
                  className="bg-stone-900/70 border border-stone-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col group"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-80 bg-stone-950 flex items-center justify-center p-3">
                    <img
                      src={dress.imageUrl}
                      alt={dress.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className="bg-stone-950/80 backdrop-blur-md border border-stone-700/50 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {dress.category || "General"}
                      </span>
                    </div>

                    {dress.color && (
                      <span className="absolute bottom-3 left-3 bg-stone-950/90 text-stone-300 text-[11px] px-2.5 py-1 rounded-lg border border-stone-800 font-medium">
                        🎨 {dress.color}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-stone-100 capitalize group-hover:text-amber-400 transition">
                        {dress.name}
                      </h3>
                      
                      {dress.description && (
                        <p className="text-stone-400 text-xs mt-1.5 line-clamp-2">
                          {dress.description}
                        </p>
                      )}

                      {/* Sizes Badges */}
                      {dress.sizes && dress.sizes.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {dress.sizes.map(s => (
                            <span key={s} className="bg-stone-950 text-stone-300 text-[10px] font-bold px-2 py-0.5 rounded border border-stone-800">
                              {s}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Pricing */}
                      <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-baseline justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-400 block">Hire Rate</span>
                          <span className="text-lg font-bold text-amber-400">
                            LKR {rentalRate.toLocaleString()} <span className="text-xs font-normal text-stone-400">/ event</span>
                          </span>
                        </div>
                        {dress.securityDeposit ? (
                          <div className="text-right">
                            <span className="text-[9px] uppercase font-bold text-stone-400 block">Deposit</span>
                            <span className="text-xs font-medium text-stone-300">
                              +LKR {dress.securityDeposit.toLocaleString()}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2 pt-1">
                      <button
                        onClick={() => openBookingModal(dress)}
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-amber-500/10"
                      >
                        ✨ Rent This Attire
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => handleDeleteDress(dress._id, dress.name)}
                          className="w-full bg-rose-950/40 text-rose-300 border border-rose-500/30 py-1.5 rounded-xl text-xs font-medium hover:bg-rose-900 transition"
                        >
                          🗑️ Remove Item
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* RENTAL BOOKING MODAL */}
      {isModalOpen && selectedDress && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative text-stone-100 my-8">
            
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-5 right-5 text-stone-400 hover:text-white bg-stone-950 rounded-full w-8 h-8 flex items-center justify-center border border-stone-800 text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-stone-800">
              <img
                src={selectedDress.imageUrl}
                alt={selectedDress.name}
                className="w-16 h-20 object-contain bg-stone-950 rounded-xl border border-stone-800 p-1"
              />
              <div>
                <span className="text-amber-400 text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {selectedDress.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-stone-100 mt-1 capitalize">{selectedDress.name}</h3>
                <p className="text-xs text-stone-400">
                  Hire Rate: <span className="font-bold text-amber-400">LKR {(selectedDress.rentPrice || selectedDress.price).toLocaleString()} / event</span>
                </p>
              </div>
            </div>

            {bookingMessage && (
              <div className={`p-4 rounded-xl text-sm font-semibold text-center mb-6 border ${
                bookingMessage.startsWith('🎉') 
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40' 
                  : 'bg-rose-950/60 text-rose-300 border-rose-500/40'
              }`}>
                {bookingMessage}
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              
              {/* Select Size */}
              {selectedDress.sizes && selectedDress.sizes.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                    Select Fit / Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedDress.sizes.map(sz => (
                      <button
                        type="button"
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                          selectedSize === sz
                            ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                            : 'bg-stone-950 text-stone-400 border border-stone-800 hover:border-stone-700'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Rental Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                    Rental Start Date *
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                    Rental Return Date *
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              {/* Pricing Breakdown Card */}
              <div className="bg-stone-950/80 border border-stone-800/80 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Rental Period:</span>
                  <span className="font-semibold text-stone-200">{rentalCalc.days} Day(s)</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Hire Subtotal:</span>
                  <span className="font-semibold text-stone-200">LKR {rentalCalc.subtotal.toLocaleString()}</span>
                </div>
                {rentalCalc.deposit > 0 && (
                  <div className="flex justify-between text-stone-400">
                    <span>Refundable Deposit:</span>
                    <span className="font-semibold text-amber-400">+LKR {rentalCalc.deposit.toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-800 flex justify-between text-sm font-bold text-stone-100">
                  <span>Total Estimated Cost:</span>
                  <span className="text-amber-400 text-base">LKR {(rentalCalc.subtotal + rentalCalc.deposit).toLocaleString()}</span>
                </div>
              </div>

              {/* Fitting Session Date */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                  Requested Fitting Session Date (Optional)
                </label>
                <input
                  type="date"
                  value={fittingDate}
                  onChange={(e) => setFittingDate(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Customer Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kamalanathan S."
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 0771234567"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                  NIC / Passport Number (For Deposit Verification)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 199512345678"
                  value={customerNic}
                  onChange={(e) => setCustomerNic(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
                  Fitting Measurements / Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Height 175cm, Chest 40in, Waist 34in"
                  value={measurements}
                  onChange={(e) => setMeasurements(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={bookingLoading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider mt-4 transition shadow-xl shadow-amber-500/20 disabled:opacity-50"
              >
                {bookingLoading ? 'Checking Availability & Booking...' : '✨ Confirm Rental Booking'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-stone-950 border-t border-stone-800/80 py-8 px-6 text-center text-stone-500 text-xs">
        <p>© 2026 Vavuniya Wedding Hub — Premium Wedding Dress & Suit Hire Management Platform.</p>
      </footer>

    </div>
  );
}
import Link from 'next/link';

export default function SiteHeader({ isAdmin }: { isAdmin?: boolean }) {
  return (
    <nav className="bg-stone-950/80 backdrop-blur-xl border-b border-stone-800/80 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">💍</span>
          <div>
            <h1 className="text-xl font-serif font-bold text-stone-100 tracking-wide group-hover:text-amber-400 transition">
              <span className="text-amber-500">Wedding Hub</span>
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
              <Link 
                href="/login" 
                className="bg-rose-950/50 text-rose-300 border border-rose-500/30 px-3 py-1 rounded-full text-xs font-bold hover:bg-rose-900 transition"
              >
                Logout 🔒
              </Link>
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
  );
}

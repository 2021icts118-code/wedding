import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function About() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-6 py-16 text-center text-stone-300 flex-grow">
        <h1 className="text-3xl font-serif font-bold text-stone-100 mb-4">System Overview</h1>
        <p className="max-w-3xl mx-auto text-sm leading-relaxed">
          This platform provides end-to-end management for Wedding Hub's dress and suit hire business: inventory and availability control, customer booking flow, payments and refundable deposits handling, fitting appointments scheduling, and an admin dashboard to monitor and manage orders. Image management utilities include seed data, duplicate/broken-image detection and repair scripts, and optional support for uploading images to external hosts like Cloudinary.
        </p>

        <ul className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <li className="bg-stone-900/70 border border-stone-800 px-4 py-2 rounded">Inventory & Availability</li>
          <li className="bg-stone-900/70 border border-stone-800 px-4 py-2 rounded">Online Booking + WhatsApp follow-up</li>
          <li className="bg-stone-900/70 border border-stone-800 px-4 py-2 rounded">Admin Dashboard & Order Pipeline</li>
        </ul>
      </main>

      <SiteFooter />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TurfExplorer, InviteExplorer } from './components/Explorers';
import { ProfileForm } from './components/ProfileForm';
import { CreateInvite } from './components/CreateInvite';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from './lib/firebase';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { user, profile } = useAuth();

  // Seed turfs if empty (for demo purposes)
  useEffect(() => {
    const seedTurfs = async () => {
      if (!user) return; // Only seed if someone is logged in to avoid write errors for guests
      try {
        const snapshot = await getDocs(collection(db, 'turfs'));
        if (snapshot.empty) {
          const initialTurfs = [
            {
              name: "Camp Nou Urban Turf",
              location: "Downtown Sports Complex, Sector 4",
              sport: "football",
              imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1000",
              pricePerHour: 1200,
              description: "Pro-grade artificial grass with LED floodlights.",
              rating: 4.8
            },
            {
              name: "Rucker Park Replica",
              location: "East Plaza Mall Roof, Level 5",
              sport: "basketball",
              imageUrl: "https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&q=80&w=1000",
              pricePerHour: 800,
              description: "High-grip asphalt court for intense outdoor balling.",
              rating: 4.5
            },
            {
              name: "Emerald Arena",
              location: "Suburban Green Belt, Plot 12",
              sport: "football",
              imageUrl: "https://images.unsplash.com/photo-1521733659461-9c1626f2f98e?auto=format&fit=crop&q=80&w=1000",
              pricePerHour: 1500,
              description: "Enclosed arena with spectator seating and snacks.",
              rating: 4.9
            }
          ];
          for (const turf of initialTurfs) {
            await addDoc(collection(db, 'turfs'), turf);
          }
        }
      } catch (e) {
        console.error('Seeding failed:', e);
      }
    };
    seedTurfs();
  }, [user]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Hero onJoin={() => setCurrentPage('invites')} />;
      case 'explore':
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <TurfExplorer />
          </div>
        );
      case 'invites':
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <InviteExplorer />
          </div>
        );
      case 'profile':
        return (
          <div className="py-12">
            <ProfileForm />
          </div>
        );
      case 'create-invite':
        return (
          <div className="py-12">
            <CreateInvite onSuccess={() => setCurrentPage('invites')} />
          </div>
        );
      default:
        return <Hero onJoin={() => setCurrentPage('invites')} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-20">
        <div className="h-12 bg-accent-orange border-t border-black flex items-center overflow-hidden">
          <div className="ticker-text flex gap-12 text-black font-black uppercase italic tracking-tighter text-sm">
            <span>• New Turf Open in Sector 7 • Join the 'Rim Rockers' Group • {profile?.displayName || 'Kevin'} invited you to 'Midnight Sesh' • 12 Players looking for game near you • Booker Arena discount: 20% off • New Turf Open in Sector 7 • Join the 'Rim Rockers' Group • Midnight Sesh starting soon •</span>
            <span>• New Turf Open in Sector 7 • Join the 'Rim Rockers' Group • {profile?.displayName || 'Kevin'} invited you to 'Midnight Sesh' • 12 Players looking for game near you • Booker Arena discount: 20% off • New Turf Open in Sector 7 • Join the 'Rim Rockers' Group • Midnight Sesh starting soon •</span>
          </div>
        </div>

        <div className="bg-neutral-950 py-16 border-t border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="font-black text-3xl tracking-tighter italic mb-4">HOPON <span className="text-accent-orange">BALLER</span></div>
              <p className="text-neutral-500 text-xs font-black uppercase tracking-[0.2em] max-w-sm leading-relaxed">
                Industrial grade networking for athletes. We bridge the gap between active turf slots and ready ballers.
              </p>
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-6 italic">Network</div>
              <ul className="text-xs font-black uppercase italic space-y-4 text-neutral-600">
                <li><button onClick={() => setCurrentPage('explore')} className="hover:text-accent-orange transition-colors">Turf Feed</button></li>
                <li><button onClick={() => setCurrentPage('invites')} className="hover:text-accent-orange transition-colors">Active Sessions</button></li>
                <li><button className="hover:text-accent-orange transition-colors text-neutral-800" disabled>Groups (Beta)</button></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-6 italic">Protocols</div>
              <ul className="text-xs font-black uppercase italic space-y-4 text-neutral-600">
                <li><button className="hover:text-accent-orange transition-colors">Safety Guide</button></li>
                <li><button className="hover:text-accent-orange transition-colors">Terms of Ops</button></li>
                <li><button className="hover:text-accent-orange transition-colors">Privacy API</button></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-neutral-900 flex justify-between items-center text-neutral-700 text-[9px] font-black tracking-[0.3em] uppercase italic">
            <span>© 2024 HopOn Baller Systems. All Rights Reserved.</span>
            <span>Ref: 96de962b-4b56-4ee1-8c56-fb2608c76ab0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

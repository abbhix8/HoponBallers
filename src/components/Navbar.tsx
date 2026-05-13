import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, LogOut, User as UserIcon, Bell, Search, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const { user, profile, login, logout, loading } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-12">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 bg-accent-orange rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-xl italic">H</span>
              </div>
              <span className="font-black text-2xl tracking-tighter italic uppercase">HOPON <span className="text-accent-orange">BALLER</span></span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              {[
                { id: 'explore', name: 'Turf Feed' },
                { id: 'invites', name: 'Active Play' },
                { id: 'players', name: 'Ballers' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`text-xs font-black uppercase tracking-widest transition-colors ${
                    currentPage === item.id ? 'text-accent-orange' : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {loading ? (
              <div className="w-20 h-6 bg-neutral-800 animate-pulse rounded-sm" />
            ) : user ? (
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => onNavigate('create-invite')}
                  className="hidden md:block text-[10px] bg-white text-black px-4 py-1.5 rounded-full font-black uppercase tracking-wider hover:bg-accent-orange transition-colors"
                >
                  CREATE INVITE +
                </button>
                <div className="flex items-center gap-4 border-l border-neutral-800 pl-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-black uppercase tracking-tight leading-none">{profile?.displayName}</p>
                    <p className="text-[10px] text-accent-orange font-bold uppercase tracking-tighter mt-1">
                      {profile?.skillLevel || 'ROOKIE'} BALLER
                    </p>
                  </div>
                  <button 
                    onClick={() => onNavigate('profile')}
                    className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 overflow-hidden relative group"
                  >
                    {profile?.photoURL ? (
                      <img src={profile.photoURL} alt={profile.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-neutral-800">
                        <UserIcon size={16} className="text-neutral-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-accent-orange/0 group-hover:bg-accent-orange/20 transition-colors" />
                  </button>
                  <button 
                    onClick={logout}
                    className="p-1 text-neutral-500 hover:text-white transition-colors"
                    title="Logout"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={login}
                className="bg-accent-orange text-black font-black uppercase text-xs tracking-widest py-2 px-6 skew-x-[-12deg] hover:bg-white transition-all transform hover:scale-105"
              >
                <div className="skew-x-[12deg] flex items-center gap-2">
                  <LogIn size={14} />
                  LOG IN
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

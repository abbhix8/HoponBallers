import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, Calendar, ArrowRight } from 'lucide-react';

interface HeroProps {
  onJoin: () => void;
}

export function Hero({ onJoin }: HeroProps) {
  return (
    <div className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-0 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 pr-12"
          >
            <div className="inline-flex items-center gap-2 bg-accent-orange/10 border border-accent-orange/20 px-3 py-1 rounded-sm mb-8">
              <span className="w-1.5 h-1.5 bg-accent-orange rounded-full animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-orange">Session Feed Live</span>
            </div>
            
            <h1 className="text-[80px] md:text-[140px] mb-8 leading-[0.8] font-black italic">
              READY<br />
              <span className="text-accent-orange">TO BALL?</span>
            </h1>
            
            <p className="text-lg text-neutral-400 max-w-xl mb-12 uppercase font-bold leading-tight tracking-tight">
              Connect with local ballers. Join active turf invites or broadcast your own session. The streets are waiting.
            </p>

            <div className="flex flex-wrap gap-6">
              <button 
                onClick={onJoin}
                className="skew-btn group"
              >
                <div className="skew-x-[12deg] flex items-center gap-3">
                  JOIN A SESSION
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
              <button className="px-10 py-4 border-2 border-neutral-800 text-white font-black uppercase text-sm tracking-widest hover:bg-neutral-800 transition-all">
                EXPLORE TURFS
              </button>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-neutral-800 pt-10">
              <div className="bg-neutral-950/50 p-4 border border-neutral-800 rounded-lg">
                <div className="text-4xl font-black italic mb-1 text-accent-orange leading-none">14K</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 font-black">Ballers Active</div>
              </div>
              <div className="bg-neutral-950/50 p-4 border border-neutral-800 rounded-lg">
                <div className="text-4xl font-black italic mb-1 text-white leading-none">180+</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 font-black">Elite Turfs</div>
              </div>
              <div className="bg-neutral-950/50 p-4 border border-neutral-800 rounded-lg">
                <div className="text-4xl font-black italic mb-1 text-accent-blue leading-none">500+</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 font-black">Weekly Sesh</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 mt-12 lg:mt-0 relative hidden lg:block"
          >
            <div className="relative p-2 bg-neutral-800 rounded-sm skew-x-[-2deg] overflow-hidden group">
              <div className="aspect-[3/4] relative overflow-hidden grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&q=80&w=1000" 
                  alt="Basketball action" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-x-6 bottom-6 p-6 bg-accent-orange text-black skew-x-[2deg]">
                <div className="text-[10px] font-black uppercase tracking-widest mb-1 italic">Vibe of the week</div>
                <h3 className="text-2xl font-black mb-2 italic">RUCKER PARK SESSION</h3>
                <p className="text-[10px] font-bold uppercase leading-tight">Every Friday at the Roof. High intensity only.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

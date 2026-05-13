import React from 'react';
import { Turf } from '../types';
import { MapPin, Star, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface TurfCardProps {
  key?: React.Key;
  turf: Turf;
  onClick: () => void;
}

export function TurfCard({ turf, onClick }: TurfCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group cursor-pointer bg-neutral-900 border border-neutral-800 rounded-sm overflow-hidden"
    >
      <div className="aspect-[16/9] relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
        <img 
          src={turf.imageUrl} 
          alt={turf.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-0 right-0 bg-accent-orange text-black px-4 py-1 text-[10px] font-black uppercase tracking-widest italic">
          {turf.sport}
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl group-hover:text-accent-orange transition-colors italic">{turf.name}</h3>
          <div className="flex items-center gap-1 text-xs font-black text-accent-orange italic">
            <Star size={14} fill="currentColor" />
            <span>{turf.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 text-[10px] font-black uppercase tracking-wider mb-6">
          <MapPin size={12} />
          <span className="truncate">{turf.location}</span>
        </div>
        <div className="flex justify-between items-center pt-6 border-t border-neutral-800">
          <div className="text-neutral-600 text-[10px] font-black uppercase tracking-[0.2em]">Live Rate</div>
          <div className="text-2xl font-black italic">₹{turf.pricePerHour}<span className="text-xs text-neutral-600 not-italic">/HR</span></div>
        </div>
      </div>
    </motion.div>
  );
}

// InviteCard.tsx 
import { Invite, UserProfile } from '../types';
import { Users, Clock, Calendar as CalIcon } from 'lucide-react';

interface InviteCardProps {
  key?: React.Key;
  invite: Invite;
  host?: UserProfile;
  onClick: () => void;
}

export function InviteCard({ invite, host, onClick }: InviteCardProps) {
  const isFull = invite.slotsFilled >= invite.slotsTotal;
  const isFootball = invite.sport === 'football';
  
  return (
    <motion.div
      whileHover={{ x: 5 }}
      onClick={onClick}
      className={`relative p-6 border-l-4 transition-all cursor-pointer ${
        isFull 
        ? 'border-neutral-700 bg-neutral-900/30 opacity-60' 
        : isFootball ? 'border-accent-orange bg-neutral-900/50' : 'border-accent-blue bg-neutral-900/50'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 italic ${
              isFootball ? 'bg-accent-orange text-black' : 'bg-accent-blue text-black'
            }`}>
              {invite.sport} SESH
            </span>
            <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest italic">{invite.date}</span>
          </div>
          <h3 className="text-3xl mb-2 italic">{invite.description || 'ACTIVE PICK-UP GAME'}</h3>
          <div className="flex items-center gap-6 text-[10px] text-neutral-400 font-black uppercase tracking-wider italic">
            <span className="flex items-center gap-1.5 border-r border-neutral-800 pr-6"><Clock size={12} /> {invite.startTime} - {invite.endTime}</span>
            <span className="flex items-center gap-1.5"><Users size={12} /> {invite.slotsTotal - invite.slotsFilled} SLOTS OPEN</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          {host && (
            <div className="text-right hidden sm:block">
              <div className="text-[9px] font-black uppercase text-neutral-600 tracking-widest mb-1 italic">Organized by</div>
              <div className="text-xs font-black uppercase italic">{host.displayName}</div>
            </div>
          )}

          <button 
            disabled={isFull}
            className={`skew-btn group min-w-[140px] px-8 py-3 ${
              isFull 
              ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-50' 
              : isFootball ? 'bg-accent-orange' : 'bg-accent-blue'
            }`}
          >
            <div className="skew-x-[12deg] font-black italic">
              {isFull ? 'FULL HOUSE' : 'HOP ON'}
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

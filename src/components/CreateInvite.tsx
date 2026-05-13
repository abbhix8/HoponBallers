import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Turf, Sport } from '../types';
import { Calendar, Clock, Users, MapPin, AlertCircle } from 'lucide-react';

interface CreateInviteProps {
  onSuccess: () => void;
}

export function CreateInvite({ onSuccess }: CreateInviteProps) {
  const { user } = useAuth();
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    turfId: '',
    sport: 'football' as Sport,
    date: new Date().toISOString().split('T')[0],
    startTime: '18:00',
    endTime: '19:00',
    slotsTotal: 10,
    description: '',
  });

  useEffect(() => {
    const fetchTurfs = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'turfs'));
        const turfData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Turf));
        setTurfs(turfData);
        if (turfData.length > 0) setFormData(prev => ({ ...prev, turfId: turfData[0].id }));
        setLoading(false);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'turfs');
      }
    };
    fetchTurfs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      const inviteRef = await addDoc(collection(db, 'invites'), {
        ...formData,
        hostId: user.uid,
        slotsFilled: 0,
        status: 'open',
        createdAt: serverTimestamp(),
      });
      onSuccess();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'invites');
    }
  };

  if (loading) return <div className="h-96 neo-blur animate-pulse rounded-sm" />;

  return (
    <div className="max-w-2xl mx-auto p-12 bg-neutral-900/30 border border-neutral-800 rounded-sm">
      <h2 className="text-5xl md:text-6xl mb-12 italic">HOST A <span className="text-accent-orange">MATCH</span></h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Session Location</label>
          <select 
            value={formData.turfId}
            onChange={e => setFormData({ ...formData, turfId: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 px-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm appearance-none"
          >
            {turfs.map(turf => (
              <option key={turf.id} value={turf.id} className="bg-black">{turf.name.toUpperCase()} [{turf.sport.toUpperCase()}]</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Schedule Date</label>
            <div className="relative">
              <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
              <input 
                type="date" 
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 pl-14 pr-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Max Slots</label>
            <div className="relative">
              <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
              <input 
                type="number" 
                value={formData.slotsTotal}
                onChange={e => setFormData({ ...formData, slotsTotal: parseInt(e.target.value) })}
                className="w-full bg-neutral-950 border border-neutral-800 pl-14 pr-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
                min="2"
                max="50"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Kickoff Time</label>
            <div className="relative">
              <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
              <input 
                type="time" 
                value={formData.startTime}
                onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 pl-14 pr-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Final Whistle</label>
            <div className="relative">
              <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
              <input 
                type="time" 
                value={formData.endTime}
                onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 pl-14 pr-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Tactical Brief</label>
          <textarea 
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 px-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm h-32 resize-none italic font-black text-sm"
            placeholder="KICKOFF PHILOSOPHY / SKILL LEVEL EXPECTED..."
          />
        </div>

        <button 
          type="submit"
          className="skew-btn w-full py-5"
        >
          <span className="skew-x-[12deg] font-black italic text-lg uppercase">
            BROADCAST KICKOFF
          </span>
        </button>
      </form>
    </div>
  );
}

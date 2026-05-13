import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { UserProfile, Sport, SkillLevel } from '../types';
import { Check, X, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';

export function ProfileForm() {
  const { profile, updateProfile } = useAuth();
  const [formData, setFormData] = useState<Partial<UserProfile>>(profile || {});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(formData);
    } finally {
      setSaving(false);
    }
  };

  const toggleSport = (sport: Sport) => {
    const sports = formData.sports || [];
    if (sports.includes(sport)) {
      setFormData({ ...formData, sports: sports.filter(s => s !== sport) });
    } else {
      setFormData({ ...formData, sports: [...sports, sport] });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-12 bg-neutral-900/30 border border-neutral-800 rounded-sm">
      <h2 className="text-5xl md:text-6xl mb-12 italic">PLAYER <span className="text-accent-orange">DOSSIER</span></h2>
      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Display Name</label>
            <input 
              type="text" 
              value={formData.displayName || ''} 
              onChange={e => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 px-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
              placeholder="YOUR CALLSIGN"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Primary Sports</label>
            <div className="flex gap-4">
              {['football', 'basketball'].map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => toggleSport(sport as Sport)}
                  className={`px-6 py-2 rounded-sm font-black text-[10px] uppercase border transition-all italic ${
                    formData.sports?.includes(sport as Sport) 
                    ? 'bg-accent-orange border-accent-orange text-black' 
                    : 'bg-transparent border-neutral-800 text-neutral-500'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Skill Rating</label>
          <div className="grid grid-cols-4 gap-2">
            {['Beginner', 'Intermediate', 'Advanced', 'Pro'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData({ ...formData, skillLevel: level as SkillLevel })}
                className={`px-3 py-3 rounded-sm font-black text-[10px] border transition-all italic ${
                  formData.skillLevel === level 
                  ? 'bg-white border-white text-black' 
                  : 'bg-transparent border-neutral-800 text-neutral-600 hover:border-neutral-700'
                }`}
              >
                {level.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Availability Window</label>
          <input 
            type="text" 
            value={formData.availability || ''} 
            onChange={e => setFormData({ ...formData, availability: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 px-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm italic font-black text-sm"
            placeholder="e.g. WEEKENDS / POST-OVAL"
          />
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-3 italic">Tactical Bio</label>
          <textarea 
            value={formData.bio || ''} 
            onChange={e => setFormData({ ...formData, bio: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 px-5 py-4 focus:border-accent-orange outline-none transition-colors rounded-sm h-40 resize-none italic font-black text-sm"
            placeholder="Describe your utility on the field..."
          />
        </div>

        <button 
          type="submit" 
          disabled={saving}
          className="skew-btn w-full"
        >
          <span className="skew-x-[12deg] font-black italic text-lg">
            {saving ? 'TRANSMITTING...' : 'UPDATE PLAYER DOSSIER'}
          </span>
        </button>
      </form>
    </div>
  );
}

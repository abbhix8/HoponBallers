import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, onSnapshot, orderBy, doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Turf, Invite, UserProfile } from '../types';
import { TurfCard, InviteCard } from './Cards';
import { Search, Filter } from 'lucide-react';

export function TurfExplorer() {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'football' | 'basketball'>('all');

  useEffect(() => {
    const fetchTurfs = async () => {
      try {
        const q = filter === 'all' 
          ? collection(db, 'turfs') 
          : query(collection(db, 'turfs'), where('sport', '==', filter));
        
        const snapshot = await getDocs(q);
        setTurfs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Turf)));
        setLoading(false);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'turfs');
      }
    };
    fetchTurfs();
  }, [filter]);

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
    {[1,2,3].map(i => <div key={i} className="h-64 bg-white/5 rounded-sm" />)}
  </div>;

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl md:text-7xl mb-2 italic">PREMIUM <span className="text-accent-orange">TURFS</span></h2>
          <p className="text-neutral-500 font-black text-[10px] uppercase tracking-[0.2em]">Book top-tier session venues</p>
        </div>
        <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded-sm">
          {['all', 'football', 'basketball'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-8 py-2 rounded-sm font-black text-[10px] uppercase tracking-widest transition-all italic ${
                filter === f ? 'bg-accent-orange text-black' : 'text-neutral-500 hover:text-white'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {turfs.map(turf => (
          <TurfCard key={turf.id} turf={turf} onClick={() => {}} />
        ))}
      </div>
    </div>
  );
}

export function InviteExplorer() {
  const [invites, setInvites] = useState<Invite[]>([]);
  const [hosts, setHosts] = useState<Record<string, UserProfile>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'invites'), where('status', '==', 'open'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const inviteData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Invite));
      setInvites(inviteData);
      
      // Fetch hosts for these invites
      const hostIds = Array.from(new Set(inviteData.map(i => i.hostId)));
      const hostMap: Record<string, UserProfile> = { ...hosts };
      
      for (const hostId of hostIds) {
        if (!hostMap[hostId]) {
          try {
            const hostDoc = await getDoc(doc(db, 'users', hostId));
            if (hostDoc.exists()) {
              hostMap[hostId] = hostDoc.data() as UserProfile;
            }
          } catch (e) {
            console.error('Failed to fetch host profile:', hostId, e);
          }
        }
      }
      setHosts(hostMap);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'invites');
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-12 gap-0">
        <div className="lg:col-span-8">
          <h2 className="text-5xl md:text-7xl mb-2 italic leading-tight">ACTIVE <span className="text-accent-orange">SESSIONS</span></h2>
          <p className="text-neutral-500 font-black text-[10px] uppercase tracking-[0.2em] mb-10">Broadcast your availability or hop on open invites</p>

          <div className="grid gap-4">
            {invites.length > 0 ? (
              invites.map(invite => (
                <InviteCard 
                  key={invite.id} 
                  invite={invite} 
                  host={hosts[invite.hostId]}
                  onClick={() => {}} 
                />
              ))
            ) : (
              <div className="p-16 border-2 border-dashed border-neutral-800 text-center text-neutral-600 rounded-sm italic font-black uppercase text-sm">
                No active session invites. <br /> Be the catalyst.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 lg:pl-12 mt-12 lg:mt-0">
          <div className="sticky top-24 space-y-10">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500 mb-6 italic">Platform Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg">
                  <p className="text-5xl font-black text-accent-orange italic leading-none">{invites.length}</p>
                  <p className="text-[10px] font-black uppercase text-neutral-500 mt-2">Active Games</p>
                </div>
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg">
                  <p className="text-5xl font-black text-accent-blue italic leading-none">42</p>
                  <p className="text-[10px] font-black uppercase text-neutral-500 mt-2">Open Slots</p>
                </div>
              </div>
            </div>

            <div className="bg-accent-orange p-8 rounded-sm skew-x-[-2deg]">
              <h3 className="text-black font-black text-2xl uppercase italic leading-none mb-3">Missing a Baller?</h3>
              <p className="text-black text-[10px] font-black leading-tight uppercase mb-6">Request a 'Wildcard' from the local network to fill your turf slot instantly.</p>
              <button className="w-full py-3 bg-black text-white font-black uppercase text-[10px] tracking-[0.2em] hover:bg-neutral-800 transition-colors italic">
                Request Random Baller
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

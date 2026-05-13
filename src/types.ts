export type Sport = 'football' | 'basketball';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
export type InviteStatus = 'open' | 'full' | 'cancelled' | 'completed';
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  email: string;
  sports: Sport[];
  skillLevel: SkillLevel;
  availability: string;
  bio: string;
  createdAt: string;
}

export interface Turf {
  id: string;
  name: string;
  location: string;
  sport: Sport;
  imageUrl: string;
  pricePerHour: number;
  description: string;
  rating: number;
}

export interface Invite {
  id: string;
  turfId: string;
  hostId: string;
  sport: Sport;
  date: string;
  startTime: string;
  endTime: string;
  slotsTotal: number;
  slotsFilled: number;
  description: string;
  status: InviteStatus;
  createdAt: string;
}

export interface JoinRequest {
  id: string;
  inviteId: string;
  requesterId: string;
  hostId: string;
  status: RequestStatus;
  message?: string;
  createdAt: string;
}

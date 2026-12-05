export type StudySpace = {
  id: string;
  name: string;
  building: string;
  floor: string;
  type: "Quiet" | "Group";
  seats: number;
  occupied: number;
  amenities: string[];
  description: string;
  slots: string[];
  bookedSlots: string[];
};

export type Booking = {
  id: string;
  spaceId: string;
  date: string;
  slot: string;
  groupSize: number;
  purpose: string;
};

export type User = {
  name: string;
  section: string;
};
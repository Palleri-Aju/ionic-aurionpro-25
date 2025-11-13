export interface TravelEntry {
  id: number;
  photoWebPath: string | null; // image preview (from Camera)
  note: string;
  lat: number | null;
  lng: number | null;
  createdAt: string; 
}

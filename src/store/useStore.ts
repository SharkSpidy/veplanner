import { create } from 'zustand';

// 1. Define what an Asset looks like
export interface VenueAsset {
  id: string;
  name: string;
  type: string;
  modelPath: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

// 2. Define the Store's structure
interface VenueState {
  width: number;
  length: number;
  assets: VenueAsset[];
  selectedId: string | null;
  
  // Actions
  addAsset: (asset: Omit<VenueAsset, 'id'>) => void;
  updateAsset: (id: string, updates: Partial<VenueAsset>) => void;
  selectAsset: (id: string | null) => void;
}

// 3. Create the actual Store
export const useStore = create<VenueState>((set) => ({
  // Initial Values
  width: 30,
  length: 20,
  assets: [],
  selectedId: null,

  // Logic to add a new item
  addAsset: (asset) => set((state) => ({
    assets: [
      ...state.assets, 
      { ...asset, id: Math.random().toString(36).substring(2, 9) }
    ]
  })),

  // Logic to move or rotate an item
  updateAsset: (id, updates) => set((state) => ({
    assets: state.assets.map((a) => (a.id === id ? { ...a, ...updates } : a)),
  })),

  // Logic to select an item
  selectAsset: (id) => set({ selectedId: id }),
}));
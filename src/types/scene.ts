export interface VenueAsset {
  id: string;
  name: string;
  type: 'furniture' | 'tech' | 'structure' | 'person';
  modelPath: string; // Path to your .glb file
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export interface VenueState {
  width: number;
  length: number;
  assets: VenueAsset[];
  selectedId: string | null;
}
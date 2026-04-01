export type DestinationType =
  | "viewpoint"
  | "mountain"
  | "attraction"
  | "market"
  | "waterfall"
  | "lake";

export type Destination = {
  id: string;
  name: string;
  type: DestinationType;
  typeLabel: string;
  coords: [number, number];
  description: string;
  distance: string;
  duration: string;
  rating: number;
  color: string;
  iconSvg: string;
};

export const BRASTAGI_CENTER: [number, number] = [3.1944, 98.5014];
export const MEDAN_CITY_CENTER: [number, number] = [3.5952, 98.6722];
export const DEFAULT_ZOOM = 13;
export const MIN_ZOOM = 10;
export const MAX_ZOOM = 18;

const mountainSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 20h18L14.5 9 12 13 9.5 9 3 20z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const flagSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 21V5m0 0h10l-1.5 3L15 11H5V5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const leafSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 18c8 0 12-6 12-12C10 6 6 10 6 18zm0 0c0-4 2-6 6-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const bagSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 8h12l-1 11H7L6 8zm3 0V6a3 3 0 016 0v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const dropSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3s6 6.2 6 10.2A6 6 0 1112 3z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const wavesSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 14c1.3 0 1.9-1 3.2-1 1.3 0 1.9 1 3.2 1s1.9-1 3.2-1 1.9 1 3.2 1 1.9-1 3.2-1 1.9 1 3.2 1M2 18c1.3 0 1.9-1 3.2-1 1.3 0 1.9 1 3.2 1s1.9-1 3.2-1 1.9 1 3.2 1 1.9-1 3.2-1 1.9 1 3.2 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const destinations: Destination[] = [
  {
    id: "bukit-gundaling",
    name: "Bukit Gundaling",
    type: "viewpoint",
    typeLabel: "Wisata Alam",
    coords: [3.2061, 98.5019],
    description: "Panorama 360° Gunung Sinabung & Sibayak",
    distance: "2.1 km dari pusat kota",
    duration: "15 menit berkendara",
    rating: 4.8,
    color: "#2D6A4F",
    iconSvg: mountainSvg,
  },
  {
    id: "gunung-sinabung",
    name: "Gunung Sinabung",
    type: "mountain",
    typeLabel: "Petualangan",
    coords: [3.1701, 98.3919],
    description: "Pendakian aktif dengan pemandangan kawah spektakuler",
    distance: "18 km dari pusat kota",
    duration: "40 menit berkendara",
    rating: 4.6,
    color: "#1B4332",
    iconSvg: flagSvg,
  },
  {
    id: "kebun-strawberry-berastagi",
    name: "Kebun Strawberry Berastagi",
    type: "attraction",
    typeLabel: "Wisata Keluarga",
    coords: [3.185, 98.51],
    description: "Petik strawberry segar langsung dari kebun",
    distance: "1.5 km dari pusat kota",
    duration: "10 menit berkendara",
    rating: 4.7,
    color: "#52B788",
    iconSvg: leafSvg,
  },
  {
    id: "pasar-tradisional-brastagi",
    name: "Pasar Tradisional Brastagi",
    type: "market",
    typeLabel: "Budaya Lokal",
    coords: [3.1944, 98.5014],
    description: "Pusat oleh-oleh & kuliner khas Karo",
    distance: "Pusat kota",
    duration: "0 menit",
    rating: 4.5,
    color: "#9A7B1F",
    iconSvg: bagSvg,
  },
  {
    id: "air-terjun-sipiso-piso",
    name: "Air Terjun Sipiso-piso",
    type: "waterfall",
    typeLabel: "Wisata Alam",
    coords: [3.11, 98.52],
    description: "Air terjun tertinggi di Sumatera Utara, 120 meter",
    distance: "24 km dari pusat kota",
    duration: "55 menit berkendara",
    rating: 4.9,
    color: "#1F8A8A",
    iconSvg: dropSvg,
  },
  {
    id: "danau-lau-kawar",
    name: "Danau Lau Kawar",
    type: "lake",
    typeLabel: "Wisata Alam",
    coords: [3.21, 98.42],
    description: "Danau vulkanik di kaki Gunung Sinabung",
    distance: "14 km dari pusat kota",
    duration: "30 menit berkendara",
    rating: 4.7,
    color: "#2F8F9D",
    iconSvg: wavesSvg,
  },
];

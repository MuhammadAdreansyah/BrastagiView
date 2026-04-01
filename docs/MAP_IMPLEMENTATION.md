# 🗺️ Komponen Peta Interaktif Wisata Sumatera Utara

Dokumentasi lengkap implementasi sistem peta pariwisata modern dengan Next.js, React-Leaflet, dan OSRM.

## 📋 Daftar Isi

1. [Spesifikasi Implementasi](#spesifikasi-implementasi)
2. [Arsitektur Komponen](#arsitektur-komponen)
3. [Setup dan Konfigurasi](#setup-dan-konfigurasi)
4. [Penggunaan API OSRM](#penggunaan-api-osrm)
5. [Styling dan UI](#styling-dan-ui)
6. [Troubleshooting](#troubleshooting)

---

## 📐 Spesifikasi Implementasi

### 1. Visual Basemap Modern

**Provider:** CartoDB Positron (Light Mode)
- **URL:** `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`
- **Karakteristik:** 
  - Styling bersih dan minimalis (mirip Google Maps)
  - Tidak ramai dengan label jalan kecil
  - Perfect untuk aplikasi wisata dan tourism
  - Attribution: OpenStreetMap + CARTO

**Implementasi:**
```tsx
<TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | &copy; <a href="https://carto.com/">CARTO</a>'
  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
  className="map-tile-green"
  maxNativeZoom={20}
  maxZoom={22}
/>
```

---

### 2. Rute Jalan Raya (OSRM API)

**Endpoint:** Public OSRM Router
- **URL Format:** `https://router.project-osrm.org/route/v1/driving/{lng_start},{lat_start};{lng_end},{lat_end}?overview=full&geometries=geojson`
- **Catatan Penting:** OSRM menggunakan format **[longitude, latitude]** (kebalikan dari leaflet)

**Konfigurasi Titik Awal (Fixed):**
- **Kota:** Medan
- **Latitude:** 3.5952°N
- **Longitude:** 98.6722°E
- Disimpan di `src/lib/mapData.ts` sebagai `MEDAN_CITY_CENTER`

**Alur Fetch:**
1. User memilih destinasi wishata
2. Hook `useOsrmRoute` melakukan fetch ke API OSRM dengan start=Medan, destination=destinasi terpilih
3. Response geometry (LineString) dirender sebagai garis rute
4. Data distance (meter) dan duration (detik) ditampilkan di panel info

**Hook Implementation:**
```tsx
// src/hooks/useOsrmRoute.ts
export function useOsrmRoute({ start, destination }: UseOsrmRouteParams): UseOsrmRouteResult {
  // - In-memory caching untuk route yang sudah di-fetch
  // - Auto-cleanup saat destination berubah
  // - Error handling dengan pesan user-friendly
}
```

---

### 3. Styling Rute Garis Jalan

**Warna:** `#2F7C4C` (Hijau gelap, sesuai tema Tailwind primary)
- **Weight (Ketebalan):** 5 pixel
- **Opacity:** 0.8 (semi-transparent untuk visibility)
- **lineCap:** `'round'` (ujung garis membulat)
- **lineJoin:** `'round'` (pertemuan garis membulat, terlihat smooth)

**CSS Class untuk Efek Visual:**
```css
.map-route-line {
  stroke: #40A662 !important;
  stroke-linecap: round !important;
  stroke-linejoin: round !important;
  opacity: 0.8 !important;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
  animation: route-flow 3s ease-in-out infinite;
}
```

**Implementasi React:**
```tsx
// src/components/map/RouteGeoJson.tsx
<GeoJSON
  data={data}
  style={{
    color: "#2F7C4C",
    weight: 5,
    opacity: 0.8,
    lineCap: "round",
    lineJoin: "round",
  }}
/>
```

---

### 4. Custom HTML Markers dengan Tailwind

**Implementasi:** `L.divIcon` untuk gaya Tailwind penuh
- **Tidak menggunakan:** Icon pin biru bawaan Leaflet (sudah dihapus)
- **Menggunakan:** Custom HTML + CSS + SVG icons

#### Marker Destinasi Wisata

**Struktur Visual:**
- Lingkaran berwarna (disesuaikan per destinasi, stored di `item.color`)
- Shadow: `shadow-md` (0 4px 12px)
- Border putih 3px untuk kontras
- Label nama destinasi di bawah
- Active state: Scale 1.2, glow animation

**Contoh Implementasi:**
```tsx
// src/components/map/CustomMarker.tsx
export function createCustomMarkerIcon(item: Destination, active: boolean): DivIcon {
  return L.divIcon({
    className: "map-marker-wrapper",
    iconSize: [120, 56],
    iconAnchor: [60, 50],
    popupAnchor: [0, -40],
    html: `
      <div class="map-marker ${active ? "map-marker-active" : ""}" style="--marker-color:${item.color};">
        <div class="map-marker-dot">
          ${item.iconSvg}
        </div>
        <div class="map-marker-label">
          ${item.name}
        </div>
      </div>
    `,
  });
}
```

**CSS Styling (src/app/globals.css):**
```css
.map-marker-dot {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  border: 3px solid #ffffff;
  box-shadow: 0 4px 12px rgba(45, 106, 79, 0.4);
  background: var(--marker-color);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.map-marker-active .map-marker-dot {
  transform: scale(1.2);
  background: #1b4332;
  animation: glow-pulse 2s ease-in-out infinite;
}
```

#### Marker Titik Awal (Kota Medan)

**Styling Khusus:**
- Warna: Abu-abu netral `#9ca3af`
- Ikon: Map pin standard
- Label: "Medan (Awal)"
- Tidak memiliki active state (tetap fixed)

```tsx
export function createStartPointMarkerIcon(): DivIcon {
  return L.divIcon({
    className: "map-marker-wrapper",
    iconSize: [120, 56],
    iconAnchor: [60, 50],
    popupAnchor: [0, -40],
    html: `
      <div class="map-marker map-marker-start">
        <div class="map-marker-dot">
          <svg><!-- SVG map pin icon --></svg>
        </div>
        <div class="map-marker-label">Medan (Awal)</div>
      </div>
    `,
  });
}
```

---

### 5. Auto-Fit Bounds (Viewport Controller)

**Komponen:** `RouteViewportController`
- Trigger: Setiap kali `routeGeoJson` atau `selectedDestination` berubah
- Logic:
  1. **Jika ada rute (route GeoJSON loaded):** Fit bounds ke semua koordinat rute dengan padding
  2. **Jika hanya ada destinasi (belum ada rute):** Fly camera ke destinasi dengan smooth animation

**Implementasi:**
```tsx
function RouteViewportController({
  routeGeoJson,
  selectedDestination,
}: {
  routeGeoJson: OsrmRouteFeature | null;
  selectedDestination: Destination | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (routeGeoJson?.geometry.type === "LineString" && routeGeoJson.geometry.coordinates.length > 1) {
      const latLngPoints = routeGeoJson.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      
      requestAnimationFrame(() => {
        map.fitBounds(latLngPoints, {
          padding: [80, 80, 80, 300],  // Top, Right, Bottom, Left (untuk panel kiri)
          animate: true,
          duration: 1,
        });
      });
      return;
    }

    if (selectedDestination) {
      const targetZoom = Math.max(map.getZoom(), 12);
      map.flyTo(selectedDestination.coords, targetZoom, {
        duration: 1.2,
        easeLinearity: 0.5,
      });
    }
  }, [map, routeGeoJson, selectedDestination]);

  return null;
}
```

**Key Features:**
- **requestAnimationFrame:** Optimasi performance, sinkron dengan browser paint cycle
- **Padding [80, 80, 80, 300]:** Memberikan space untuk panel kiri (300px)
- **flyTo easing:** Linear easing untuk transisi yang smooth
- **Responsive zoom:** Zoom level menyesuaikan viewport

---

## 🏗️ Arsitektur Komponen

### File Structure
```
src/
├── components/
│   └── map/
│       ├── MapClient.tsx          # Main map component dengan Leaflet
│       ├── CustomMarker.tsx        # Marker icon factory functions
│       ├── RouteGeoJson.tsx        # GeoJSON route rendering
│       └── MapSection.tsx          # Wrapper dengan left panel (destinations list)
├── hooks/
│   └── useOsrmRoute.ts            # OSRM API fetching + caching
├── lib/
│   ├── mapData.ts                 # Constants (destinations, zoom levels, coordinates)
│   └── assets.ts                  # Other utilities
└── app/
    └── globals.css                # Leaflet + Map styling
```

### Alur Data

```
MapSection (Parent)
  ├─ State: selectedId, isFullscreen
  ├─ Hook: useOsrmRoute(start=MEDAN, destination=selectedDestination)
  │   └─ Returns: routeGeoJson, distance, duration, isLoading, error
  │
  └─ MapClient (Child)
      ├─ Prop: routeGeoJson, isRouteLoading, routeError
      ├─ Components in map:
      │   ├─ TileLayer (CartoDB Positron)
      │   ├─ Marker (start point Medan)
      │   ├─ Markers (all destinations)
      │   ├─ RouteGeoJson (render garis rute)
      │   ├─ RouteViewportController (auto-fit bounds)
      │   ├─ MapResizeController (invalidate size)
      │   └─ MapControls (zoom, home, fullscreen)
      │
      └─ Left Panel (destinations list with live metrics)
```

---

## 🚀 Setup dan Konfigurasi

### Prasyarat
- Node.js 18+
- React 19.2.4
- Next.js 16.2.1
- Tailwind CSS 4

### Dependencies
```json
{
  "react-leaflet": "^5.0.0",
  "leaflet": "^1.9.4",
  "@types/leaflet": "^1.9.21",
  "geojson": "^0.5.3"
}
```

### Environment Variables
Tidak ada environment variables khusus (OSRM adalah public API gratis).

### Konfigurasi TypeScript (tsconfig.json)
```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true
  }
}
```

---

## 📡 Penggunaan API OSRM

### Request Format

**Endpoint:**
```
GET https://router.project-osrm.org/route/v1/driving/{lng_start},{lat_start};{lng_end},{lat_end}?overview=full&geometries=geojson
```

**Parameters:**
- `{lng_start},{lat_start}` - Koordinat Medan: `98.6722,3.5952`
- `{lng_end},{lat_end}` - Koordinat destinasi (dinamis)
- `overview=full` - Kembalikan full route geometry
- `geometries=geojson` - Format output sebagai GeoJSON

**Contoh Request:**
```
https://router.project-osrm.org/route/v1/driving/98.6722,3.5952;98.5019,3.2061?overview=full&geometries=geojson
```

### Response Structure

```json
{
  "code": "Ok",
  "routes": [
    {
      "geometry": {
        "type": "LineString",
        "coordinates": [[lng1, lat1], [lng2, lat2], ...]
      },
      "distance": 23456,  // dalam meter
      "duration": 1234    // dalam detik
    }
  ]
}
```

### Error Handling

```tsx
if (data.code !== "Ok" || !data.routes?.length) {
  throw new Error(data.message ?? "Rute jalan tidak ditemukan.");
}
```

### Caching Strategy

Hook `useOsrmRoute` menggunakan in-memory cache berbasis endpoint:
- **Key:** Full API URL (unique per start + destination pair)
- **Value:** { routeGeoJson, distanceMeters, durationSeconds }
- **Benefit:** Perpindahan destinasi yang cepat tanpa re-fetch

```tsx
const routeCacheRef = useRef(new Map());

if (routeCacheRef.current.has(endpoint)) {
  // Return cached result immediately
  return cachedRoute;
}

// Fetch from API
const result = await fetch(endpoint);
// Store in cache
routeCacheRef.current.set(endpoint, { routeGeoJson, distanceMeters, durationSeconds });
```

---

## 🎨 Styling dan UI

### Color Palette

| Elemen | Warna | Hex | Tailwind |
|--------|-------|-----|----------|
| Primary (Buttons, Active) | Hijau Gelap | #2D6A4F | primary |
| Rute Garis | Hijau Sedang | #2F7C4C | custom |
| Marker Medan | Abu-abu | #9CA3AF | gray-400 |
| Background Panel | Putih | #FFFFFF | white |
| Text Primary | Gelap | #1A1A1A | gray-900 |
| Text Secondary | Abu-abu | #6B7280 | gray-500 |
| Accent (Loading) | Hijau Terang | #40A662 | green-500 |

### Animasi

| Animasi | Durasi | Trigger |
|---------|--------|---------|
| `glow-pulse` | 2s | Marker active |
| `pulse-ring` | 1.5s | Marker active (ring effect) |
| `route-flow` | 3s | Route line render |

### Responsive Breakpoints

Peta menggunakan grid system Tailwind standar:
- Mobile: 1 kolom (map full width)
- Tablet/Desktop: 3 kolom (map 2/3, panel 1/3)
- Fullscreen: Toggle menyembunyikan panel kiri

---

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

> **Note:** Leaflet tidak support IE 11 (eol)

---

## ⚡ Performance Tips

1. **Lazy-load MapClient:**
   ```tsx
   const MapClient = dynamic(() => import("@/components/map/MapClient"), {
     ssr: false,
   });
   ```

2. **Cache routes aggressively** (sudah ada di hook)

3. **Use CRS:EPSG3857** (default, optimal untuk OSM-based tiles)

4. **Limit zoom levels** (MIN_ZOOM=10, MAX_ZOOM=18)

---

## 🐛 Troubleshooting

### Masalah: Peta tidak muncul atau blank

**Solusi:**
1. Pastikan CSS Leaflet ter-import: `import "leaflet/dist/leaflet.css"`
2. Check browser console untuk error networking
3. Pastikan container memiliki height yang defined (tidak auto)

### Masalah: Marker tidak tampil benar

**Solusi:**
1. Pastikan `MaxNativeZoom` dan `maxZoom` ter-set di TileLayer
2. Check apakah iconAnchor dan popupAnchor sesuai dengan iconSize
3. Verifikasi HTML di divIcon tidak ada XSS

### Masalah: Route tidak fit ke viewport

**Solusi:**
1. Check OSRM response memiliki coordinates valid
2. Pastikan `RouteViewportController` dipasang dalam `MapContainer`
3. Cek padding values di `fitBounds` (mungkin terlalu besar)

### Masalah: OSRM endpoint timeout

**Solusi:**
1. Gunakan fallback provider: https://api.openrouteservice.org (perlu API key)
2. Tambahkan timeout di fetch call
3. Cache lebih agresif

---

## 📚 Referensi

- **Leaflet Docs:** https://leafletjs.com/
- **React-Leaflet:** https://react-leaflet.js.org/
- **OSRM API:** https://router.project-osrm.org/
- **CartoDB Basemaps:** https://carto.com/basemaps/
- **Tailwind CSS:** https://tailwindcss.com/

---

## 📝 Lisensi & Atribusi

- **Map Data:** © OpenStreetMap contributors
- **Basemap:** © CARTO
- **Routing:** © OpenRouteService Project (OSRM)
- **UI Framework:** Tailwind CSS + shadcn/ui

---

**Last Updated:** April 2026  
**Status:** Production Ready ✅

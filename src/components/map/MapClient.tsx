"use client";

import "leaflet/dist/leaflet.css";

import { Expand, Home, Minus, Plus, Target } from "lucide-react";
import L from "leaflet";
import { useCallback, useEffect, useRef, useMemo } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";

import { RouteGeoJson } from "@/components/map/RouteGeoJson";
import { createCustomMarkerIcon, createStartPointMarkerIcon } from "@/components/map/CustomMarker";
import { DestinationInfoPanel } from "@/components/map/DestinationInfoPanel";
import type { OsrmRouteFeature } from "@/hooks/useOsrmRoute";
import {
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MEDAN_CITY_CENTER,
  MIN_ZOOM,
  type Destination,
} from "@/lib/mapData";

delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  iconUrl: "/leaflet/marker-icon.png",
  shadowUrl: "/leaflet/marker-shadow.png",
});

type MapClientProps = {
  destinations: Destination[];
  selectedId: string | null;
  defaultCenter: [number, number];
  onSelect: (id: string | null) => void;
  onReset: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  routeGeoJson: OsrmRouteFeature | null;
  isRouteLoading?: boolean;
  routeError?: string | null;
  routeDistance?: string;
  routeDuration?: string;
};

function MapControls({
  defaultCenter,
  onReset,
  onToggleFullscreen,
}: {
  defaultCenter: [number, number];
  onReset: () => void;
  onToggleFullscreen: () => void;
}) {
  const map = useMap();

  return (
    <div className="absolute right-4 top-4 z-[900] flex flex-col gap-1">
      <button
        className="map-control-btn"
        onClick={() => map.zoomIn()}
        aria-label="Zoom in"
      >
        <Plus className="size-4" />
      </button>
      <button
        className="map-control-btn"
        onClick={() => map.zoomOut()}
        aria-label="Zoom out"
      >
        <Minus className="size-4" />
      </button>
      <button
        className="map-control-btn"
        onClick={() => {
          map.setView(defaultCenter, DEFAULT_ZOOM);
          onReset();
        }}
        aria-label="Reset view"
      >
        <Home className="size-4" />
      </button>
      <button
        className="map-control-btn"
        onClick={onToggleFullscreen}
        aria-label="Toggle fullscreen"
      >
        <Expand className="size-4" />
      </button>
    </div>
  );
}

function RouteViewportController({
  routeGeoJson,
  selectedDestination,
}: {
  routeGeoJson: OsrmRouteFeature | null;
  selectedDestination: Destination | null;
}) {
  const map = useMap();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const animatingRef = useRef(false);

  useEffect(() => {
    if (!map) return;

    // Cleanup previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    console.log('[RouteViewportController] Effect triggered:', {
      hasRoute: !!routeGeoJson,
      coordsCount: routeGeoJson?.geometry.coordinates.length,
      selectedDest: selectedDestination?.name,
      isAnimating: animatingRef.current,
    });

    // Jika sedang animasi, skip untuk prevent jittering
    if (animatingRef.current) {
      console.log('[RouteViewportController] Skipping - animation in progress');
      return;
    }

    // Jika ada rute (geometry GeoJSON dari OSRM)
    if (routeGeoJson?.geometry.type === "LineString" && routeGeoJson.geometry.coordinates.length > 1) {
      // Convert dari [lng, lat] ke [[lat, lng], [lat, lng], ...]
      const latLngBounds = routeGeoJson.geometry.coordinates.map(([lng, lat]) => [lat, lng] as [number, number]);
      
      // Hanya trigger fitBounds jika ada minimal 2 titik
      if (latLngBounds.length >= 2) {
        console.log('[RouteViewportController] Preparing fitBounds animation');
        
        animatingRef.current = true;

        // Use timeout untuk ensure map ready
        timeoutRef.current = setTimeout(() => {
          try {
            // Create bounds from route coordinates
            const bounds = window.L.latLngBounds(latLngBounds);

            console.log('[RouteViewportController] Executing fitBounds');
            
            // Fit bounds dengan padding dan duration proper
            map.fitBounds(bounds, {
              padding: [50, 50],
              animate: true,
              duration: 1.2, // 1.2 detik untuk smooth animation
            });

            // Mark animation as done setelah duration
            timeoutRef.current = setTimeout(() => {
              animatingRef.current = false;
              console.log('[RouteViewportController] Animation complete');
            }, 1300); // Slightly longer than animation duration

          } catch (error) {
            console.error('[RouteViewportController] Error fitting bounds:', error);
            animatingRef.current = false;
          }
        }, 50); // Reduce delay untuk responsiveness
      }
      return;
    }

    // Jika hanya ada destinasi tapi belum ada rute
    if (selectedDestination) {
      console.log('[RouteViewportController] Flying to destination:', selectedDestination.name);
      
      animatingRef.current = true;

      map.flyTo(selectedDestination.coords, 13, {
        duration: 1.2,
        easeLinearity: 0.5,
      });

      // Mark animation as done setelah duration
      timeoutRef.current = setTimeout(() => {
        animatingRef.current = false;
        console.log('[RouteViewportController] FlyTo animation complete');
      }, 1300);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [map, routeGeoJson, selectedDestination]);

  return null;
}

function MapResizeController({ isFullscreen }: { isFullscreen: boolean }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize({ animate: true });
    }, 180);

    return () => {
      clearTimeout(timer);
    };
  }, [isFullscreen, map]);

  return null;
}

export default function MapClient({
  destinations,
  selectedId,
  defaultCenter,
  onSelect,
  onReset,
  onToggleFullscreen,
  isFullscreen,
  routeGeoJson,
}: MapClientProps) {
  const selectedDestination = useMemo(
    () => destinations.find((item) => item.id === selectedId) ?? null,
    [destinations, selectedId]
  );

  // Stable marker click handler
  const handleMarkerClick = useCallback((destinationId: string) => {
    console.log('[MapClient] handleMarkerClick called with ID:', destinationId);
    onSelect(destinationId);
  }, [onSelect]);

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={defaultCenter}
        zoom={DEFAULT_ZOOM}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          className="map-tile-green"
          maxNativeZoom={20}
          maxZoom={22}
        />

        <Marker position={MEDAN_CITY_CENTER} icon={createStartPointMarkerIcon()} />

        {destinations.map((item) => (
          <Marker
            key={item.id}
            position={item.coords}
            icon={createCustomMarkerIcon(item, selectedDestination?.id === item.id)}
            eventHandlers={{
              click: () => handleMarkerClick(item.id),
            }}
          />
        ))}

        {routeGeoJson ? (
          <RouteGeoJson 
            key={`route-${selectedDestination?.id}-${routeGeoJson.geometry.coordinates.length}`}
            data={routeGeoJson} 
          />
        ) : null}

        <RouteViewportController
          routeGeoJson={routeGeoJson}
          selectedDestination={selectedDestination}
        />

        <MapResizeController isFullscreen={isFullscreen} />

        <MapControls
          defaultCenter={defaultCenter}
          onReset={onReset}
          onToggleFullscreen={onToggleFullscreen}
        />
      </MapContainer>

      <div className="absolute bottom-4 left-4 z-[900] rounded-xl bg-white p-3 text-xs shadow-md">
        <p className="font-semibold text-primary">Legenda</p>
        <div className="mt-2 space-y-1 text-[#4B5563]">
          <p><span className="inline-block size-2 rounded-full align-middle mr-2" style={{ backgroundColor: "#9CA3AF" }} />Titik Awal (Medan)</p>
          <p><span className="inline-block size-2 rounded-full align-middle mr-2" style={{ backgroundColor: "#2D6A4F" }} />Destinasi Wisata</p>
          <p><span className="inline-block size-2 rounded-full align-middle mr-2" style={{ backgroundColor: "#2F7C4C" }} />Rute Jalan OSRM</p>
          <p><span className="inline-block size-2 rounded-full align-middle mr-2" style={{ backgroundColor: "#95D5B2" }} />Area Sekitar</p>
        </div>
      </div>

      <DestinationInfoPanel
        destination={selectedDestination}
        onClose={() => onSelect(null)}
      />

      <button
        type="button"
        className="absolute bottom-4 right-4 z-[900] inline-flex items-center gap-1 rounded-full border border-green-200 bg-white px-3 py-2 text-xs font-medium text-primary shadow-sm hover:bg-green-50"
        onClick={onReset}
      >
        <Target className="size-3.5" /> Reset
      </button>
    </div>
  );
}

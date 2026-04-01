"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Feature, LineString } from "geojson";

type Coordinates = [number, number];

type RouteLineGeometry = LineString;
export type OsrmRouteFeature = Feature<RouteLineGeometry, { distance: number; duration: number }>;

type UseOsrmRouteParams = {
  start: Coordinates;
  destination: Coordinates | null;
};

type UseOsrmRouteResult = {
  routeGeoJson: OsrmRouteFeature | null;
  distanceMeters: number | null;
  durationSeconds: number | null;
  isLoading: boolean;
  error: string | null;
};

export function useOsrmRoute({ start, destination }: UseOsrmRouteParams): UseOsrmRouteResult {
  const [routeGeoJson, setRouteGeoJson] = useState<OsrmRouteFeature | null>(null);
  const [distanceMeters, setDistanceMeters] = useState<number | null>(null);
  const [durationSeconds, setDurationSeconds] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const routeCacheRef = useRef<
    Map<string, { routeGeoJson: OsrmRouteFeature; distanceMeters: number; durationSeconds: number }>
  >(new Map());

  const endpoint = useMemo(() => {
    if (!destination) {
      return null;
    }

    // Ensure coordinates are valid
    if (!Array.isArray(destination) || destination.length !== 2) {
      console.warn('[useOsrmRoute] Invalid destination coordinates:', destination);
      return null;
    }

    const [startLat, startLng] = start;
    const [destinationLat, destinationLng] = destination;

    const url = `https://router.project-osrm.org/route/v1/driving/${startLng},${startLat};${destinationLng},${destinationLat}?overview=full&geometries=geojson`;
    console.log('[useOsrmRoute] Generated endpoint:', url);
    return url;
  }, [destination, start]);

  useEffect(() => {
    if (!endpoint) {
      // Clear state saat tidak ada destination
      console.log('[useOsrmRoute] No endpoint, clearing state');
      setRouteGeoJson(null);
      setDistanceMeters(null);
      setDurationSeconds(null);
      setError(null);
      setIsLoading(false);
      return;
    }

    console.log('[useOsrmRoute] Endpoint changed:', endpoint);
    const controller = new AbortController();
    
    // Check cache
    const cachedRoute = routeCacheRef.current.get(endpoint);

    if (cachedRoute) {
      // Immediate return dari cache - ALWAYS set state even from cache
      console.log('[useOsrmRoute] Returning from cache');
      // Set all state at once to batch updates
      setRouteGeoJson(cachedRoute.routeGeoJson);
      setDistanceMeters(cachedRoute.distanceMeters);
      setDurationSeconds(cachedRoute.durationSeconds);
      setError(null);
      setIsLoading(false);
      // DON'T return - let cleanup run
      return () => {
        controller.abort();
      };
    }

    // State: clear lama data sebelum fetch baru - batch all at once
    console.log('[useOsrmRoute] Fetching new route...');
    setRouteGeoJson(null);
    setDistanceMeters(null);
    setDurationSeconds(null);
    setError(null);
    setIsLoading(true);

    const fetchRoute = async () => {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Gagal mengambil rute (HTTP ${response.status})`);
        }

        const data = (await response.json()) as {
          code?: string;
          routes?: Array<{
            distance: number;
            duration: number;
            geometry: RouteLineGeometry;
          }>;
          message?: string;
        };

        if (data.code !== "Ok" || !data.routes?.length) {
          throw new Error(data.message ?? "Rute jalan tidak ditemukan.");
        }

        const [primaryRoute] = data.routes;

        const feature: OsrmRouteFeature = {
          type: "Feature",
          properties: {
            distance: primaryRoute.distance,
            duration: primaryRoute.duration,
          },
          geometry: primaryRoute.geometry,
        };

        routeCacheRef.current.set(endpoint, {
          routeGeoJson: feature,
          distanceMeters: primaryRoute.distance,
          durationSeconds: primaryRoute.duration,
        });

        console.log('[useOsrmRoute] Route fetched successfully:', {
          distance: primaryRoute.distance,
          duration: primaryRoute.duration,
          coordinates: primaryRoute.geometry.coordinates.length
        });
        
        // Set state dengan feature yang baru
        setRouteGeoJson(feature);
        setDistanceMeters(primaryRoute.distance);
        setDurationSeconds(primaryRoute.duration);
        setError(null);
        setIsLoading(false);
      } catch (fetchError) {
        if (fetchError instanceof Error && fetchError.name === "AbortError") {
          console.log('[useOsrmRoute] Fetch aborted');
          return;
        }

        const message =
          fetchError instanceof Error
            ? fetchError.message
            : "Terjadi kesalahan saat memuat rute.";

        console.error('[useOsrmRoute] Fetch error:', message);
        setRouteGeoJson(null);
        setDistanceMeters(null);
        setDurationSeconds(null);
        setError(message);
        setIsLoading(false);
      }
    };

    void fetchRoute();

    return () => {
      controller.abort();
    };
  }, [endpoint]);

  return {
    routeGeoJson,
    distanceMeters,
    durationSeconds,
    isLoading,
    error,
  };
}

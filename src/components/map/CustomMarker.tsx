"use client";

import L, { type DivIcon } from "leaflet";
import type { Destination } from "@/lib/mapData";

/**
 * Creates a modern, custom HTML-based marker icon using Leaflet's divIcon.
 * The marker uses Tailwind CSS classes for styling and supports:
 * - Destination-specific color backgrounds
 * - Active state with glow animation
 * - SVG icons embedded directly in HTML
 * - Clean label typography below the marker dot
 *
 * @param item - Destination object containing color, name, and iconSvg
 * @param active - Whether the marker is currently selected/active
 * @returns L.DivIcon configured for use with Leaflet Markers
 */
export function createCustomMarkerIcon(item: Destination, active: boolean): DivIcon {
  return L.divIcon({
    className: "map-marker-wrapper",
    iconSize: [120, 56],
    iconAnchor: [60, 50],
    popupAnchor: [0, -40],
    html: `
      <div class="map-marker ${active ? "map-marker-active" : ""}" style="--marker-color:${item.color};">
        <div class="map-marker-dot" title="${item.name}">
          ${item.iconSvg}
        </div>
        <div class="map-marker-label">
          ${item.name}
        </div>
      </div>
    `,
  });
}

/**
 * Creates a fixed, high-visibility marker for the start point (Kota Medan).
 * Uses a neutral gray color to differentiate from destination markers.
 *
 * @returns L.DivIcon for the start point marker
 */
export function createStartPointMarkerIcon(): DivIcon {
  return L.divIcon({
    className: "map-marker-wrapper",
    iconSize: [120, 56],
    iconAnchor: [60, 50],
    popupAnchor: [0, -40],
    html: `
      <div class="map-marker map-marker-start">
        <div class="map-marker-dot" title="Titik Awal - Kota Medan">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="10" r="3" fill="currentColor"/>
          </svg>
        </div>
        <div class="map-marker-label">Medan (Awal)</div>
      </div>
    `,
  });
}

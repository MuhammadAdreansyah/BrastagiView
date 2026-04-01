"use client";

import type { GeoJsonObject } from "geojson";
import { GeoJSON } from "react-leaflet";

type RouteGeoJsonProps = {
  data: GeoJsonObject;
};

export function RouteGeoJson({ data }: RouteGeoJsonProps) {
  return (
    <GeoJSON
      data={data}
      style={{
        color: "#2F7C4C",
        weight: 5,
        opacity: 0.8,
        lineCap: "round" as const,
        lineJoin: "round" as const,
      }}
    />
  );
}

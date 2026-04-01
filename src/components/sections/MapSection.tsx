"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Route } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { useOsrmRoute } from "@/hooks/useOsrmRoute";
import {
  BRASTAGI_CENTER,
  destinations,
  MEDAN_CITY_CENTER,
  type Destination,
} from "@/lib/mapData";

const MapClient = dynamic(() => import("@/components/map/MapClient"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-green-50 rounded-2xl animate-pulse flex items-center justify-center">
      <p className="text-primary font-medium">Memuat peta...</p>
    </div>
  ),
});

export function MapSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectedDestination = useMemo(
    () => destinations.find((item) => item.id === selectedId) ?? null,
    [selectedId]
  );

  const {
    routeGeoJson,
    distanceMeters,
    durationSeconds,
    isLoading,
    error,
  } = useOsrmRoute({
    start: MEDAN_CITY_CENTER,
    destination: selectedDestination?.coords ?? null,
  });

  const routeDistance =
    distanceMeters == null ? "-" : `${(distanceMeters / 1000).toFixed(1)} km`;
  const routeDuration =
    durationSeconds == null ? "-" : `${Math.round(durationSeconds / 60)} menit`;

  const openRoute = (destination: Destination) => {
    setSelectedId(destination.id);
  };

  const resetAll = () => {
    setSelectedId(null);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-primary font-medium text-xs sm:text-sm tracking-widest uppercase block mb-2">
            Navigasi Wisata
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B4332] mt-2 mb-3">
            Jelajahi Destinasi Interaktif
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-2">
            Pilih destinasi favorit Anda, lihat rute perjalanan dari Medan, dan dapatkan estimasi waktu tempuh yang akurat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={[
              "lg:col-span-3 transition-all duration-300",
              isFullscreen ? "lg:col-span-5" : "",
            ].join(" ")}
          >
            <div
              className="rounded-2xl overflow-hidden shadow-xl border border-green-100"
              style={{ height: isFullscreen ? "100vh" : "600px" }}
            >
              <MapClient
                destinations={destinations}
                selectedId={selectedId}
                defaultCenter={BRASTAGI_CENTER}
                onSelect={setSelectedId}
                onReset={resetAll}
                onToggleFullscreen={() => setIsFullscreen((state) => !state)}
                isFullscreen={isFullscreen}
                routeGeoJson={routeGeoJson}
              />
            </div>
          </motion.div>

          {/* Sidebar: Destination List & Info */}
          {!isFullscreen ? (
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {/* Destination List Card */}
              <div className="bg-white rounded-2xl border border-green-200 overflow-hidden shadow-lg">
                <div className="bg-[#2D6A4F] p-4 sm:p-5">
                  <h3 className="text-white font-heading font-semibold text-base sm:text-lg flex items-center gap-2">
                    <span className="text-lg">📍</span> Destinasi Tersedia
                  </h3>
                </div>
                
                <div className="p-3 sm:p-4 max-h-[280px] overflow-y-auto space-y-2">
                  {destinations.map((item) => {
                    const isActive = selectedDestination?.id === item.id;
                    return (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.02 }}
                        role="button"
                        tabIndex={0}
                        onClick={() => openRoute(item)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            openRoute(item);
                          }
                        }}
                        className={[
                          "w-full text-left flex items-center gap-3 rounded-lg px-3 py-2.5 transition cursor-pointer border border-transparent",
                          isActive
                            ? "bg-[#F0FDF4] border-[#2D6A4F] shadow-sm"
                            : "hover:bg-[#F0FDF4] hover:border-[#2D6A4F]/20",
                        ].join(" ")}
                      >
                        <span
                          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white font-bold text-xs"
                          style={{ backgroundColor: item.color }}
                        >
                          {destinations.indexOf(item) + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#1A1A1A]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6B7280] mt-0.5">{item.distance}</p>
                        </div>
                        <Button
                          variant="ghost"
                          className={[
                            "rounded-md text-xs font-semibold px-2.5 py-1.5 h-auto whitespace-nowrap transition-colors",
                            isActive
                              ? "bg-[#2D6A4F] text-white hover:bg-[#1B4332]"
                              : "bg-[#E8F5E9] text-[#2D6A4F] hover:bg-[#C8E6C9]",
                          ].join(" ")}
                          onClick={(event) => {
                            event.stopPropagation();
                            openRoute(item);
                          }}
                        >
                          {isActive ? "✓ Aktif" : "Rute"}
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Route Information Card */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl border border-green-200 p-5 sm:p-6 shadow-lg"
              >
                <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-green-100">
                  <div className="inline-flex size-9 items-center justify-center rounded-lg bg-[#E8F5E9]">
                    <Route className="size-5 text-[#2D6A4F]" />
                  </div>
                  <h4 className="font-heading font-semibold text-[#1A1A1A] text-base">Estimasi Rute</h4>
                </div>

                {selectedDestination ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-[#9CA3AF] font-semibold uppercase tracking-widest">Rute Perjalanan</p>
                      <p className="text-sm font-semibold text-[#1A1A1A] mt-2">
                        <span className="text-[#2D6A4F]">📍</span> Medan → {selectedDestination.name}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="rounded-lg bg-[#F0FDF4] p-3 border border-[#C8E6C9]">
                        <p className="text-xs text-[#6B7280] font-semibold">Jarak</p>
                        <p className="text-lg font-bold text-[#2D6A4F] mt-1.5">{routeDistance}</p>
                      </div>
                      <div className="rounded-lg bg-[#F0FDF4] p-3 border border-[#C8E6C9]">
                        <p className="text-xs text-[#6B7280] font-semibold">Waktu Tempuh</p>
                        <p className="text-lg font-bold text-[#2D6A4F] mt-1.5">{routeDuration}</p>
                      </div>
                    </div>

                    {isLoading && (
                      <div className="flex items-center gap-2 text-[#2D6A4F] text-sm pt-2 px-3 py-2 bg-[#E8F5E9] rounded-lg">
                        <div className="animate-spin h-4 w-4 border-2 border-[#2D6A4F] border-t-transparent rounded-full" />
                        <span className="font-medium">Memuat rute jalan...</span>
                      </div>
                    )}
                    {error && (
                      <div className="px-3 py-2 bg-red-50 rounded-lg">
                        <p className="text-sm text-red-700 font-medium">⚠️ {error}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm text-[#9CA3AF] font-medium">
                      👈 Pilih destinasi untuk melihat rute
                    </p>
                  </div>
                )}
              </motion.div>
            </motion.aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}

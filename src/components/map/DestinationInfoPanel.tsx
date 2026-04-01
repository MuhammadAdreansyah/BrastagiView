"use client";

import { X } from "lucide-react";
import type { Destination } from "@/lib/mapData";

interface DestinationInfoPanelProps {
  destination: Destination | null;
  onClose: () => void;
}

export function DestinationInfoPanel({
  destination,
  onClose,
}: DestinationInfoPanelProps) {
  if (!destination) return null;

  return (
    <div className="absolute right-4 top-4 z-[850] w-64 rounded-2xl bg-white shadow-xl ring-1 ring-black/10 overflow-hidden">
      {/* Header */}
      <div 
        className="flex items-start justify-between px-4 py-4 text-white gap-3"
        style={{ backgroundColor: destination.color }}
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base leading-tight">{destination.name}</h3>
          <span className="mt-2 inline-flex rounded-full bg-white/30 px-2.5 py-1 text-xs font-medium">
            {destination.typeLabel}
          </span>
        </div>
        <button
          onClick={onClose}
          className="shrink-0 p-2 hover:bg-white/20 transition rounded-lg"
          aria-label="Tutup"
        >
          <X className="size-4" />
        </button>
      </div>

      {/* Content - Minimal */}
      <div className="px-4 py-4">
        <p className="text-sm text-gray-700 leading-relaxed">{destination.description}</p>
      </div>
    </div>
  );
}

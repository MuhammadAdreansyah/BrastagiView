"use client";

import Image from "next/image";
import { useState } from "react";

import { siteImages } from "@/lib/assets";

type BrandLogoProps = {
  className?: string;
  width?: number;
  height?: number;
};

export function BrandLogo({
  className = "h-14 sm:h-16 md:h-20 lg:h-24",
  width = 320,
  height = 100,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <span className="inline-flex items-center justify-center flex-shrink-0">
      {!imageError ? (
        <Image
          src={siteImages.logo.main}
          alt="Logo BrastagiView"
          width={width}
          height={height}
          className={`${className} max-w-full h-auto object-contain`}
          onError={() => setImageError(true)}
          priority
          quality={100}
        />
      ) : (
        <span className="inline-flex h-14 sm:h-16 md:h-20 lg:h-24 w-44 sm:w-52 md:w-64 lg:w-80 rounded-xl bg-primary/15 ring-1 ring-primary/20 flex-shrink-0" />
      )}
    </span>
  );
}

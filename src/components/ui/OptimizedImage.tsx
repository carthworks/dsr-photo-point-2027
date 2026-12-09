"use client";

import React from "react";
import { getImageProps, type StaticImageData } from "next/image";

export interface OptimizedImageProps {
  src: StaticImageData | string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  quality?: number;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  sizes,
  quality = 75,
  className,
  loading,
  decoding = "async",
  fetchPriority,
}: OptimizedImageProps) {
  const rawSrc = typeof src === "string" ? src : src.src;
  const resolvedWidth =
    width ?? (typeof src === "object" && "width" in src ? src.width : undefined);
  const resolvedHeight =
    height ??
    (typeof src === "object" && "height" in src ? src.height : undefined);

  const { props } = getImageProps({
    src,
    alt,
    width: resolvedWidth,
    height: resolvedHeight,
    sizes,
    quality,
    loading,
    decoding,
    fetchPriority,
  });

  const { style: _ignoredStyle, ...imgProps } = props;
  void _ignoredStyle;

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.srcset = "";
    img.src = rawSrc;
  };

  /* eslint-disable @next/next/no-img-element */
  return (
    <img
      {...imgProps}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      onError={handleError}
      data-opt-img=""
      className={className}
    />
  );
  /* eslint-enable @next/next/no-img-element */
}

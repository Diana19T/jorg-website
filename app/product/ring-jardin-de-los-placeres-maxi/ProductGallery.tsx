"use client";

import { ImageGallery } from "@/components/primitives/ImageGallery";
import { GALLERY, useMetal } from "./metal";

/** The product photos of the metal picked with the swatches. */
export function ProductGallery() {
  return <ImageGallery images={GALLERY[useMetal()]} />;
}

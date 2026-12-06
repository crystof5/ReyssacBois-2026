import type { Metadata } from "next"

export function buildDescription(input: string | null | undefined, fallback: string): string {
  const raw = (input ?? "").trim()
  const base = raw || fallback
  // Petit nettoyage + coupe pour rester “safe” côté SERP
  const normalized = base.replace(/\s+/g, " ").trim()
  return normalized.length > 160 ? `${normalized.slice(0, 157).trimEnd()}…` : normalized
}

/** Image de partage par défaut (1200x630, photo de l'atelier + identité). */
export const DEFAULT_OG_IMAGE = {
  url: "/og-reyssac-bois.jpg",
  width: 1200,
  height: 630,
  alt: "Reyssac Bois, négoce et vente de bois à Agen (Boé) depuis 1850",
} as const

type OgImage = { url: string; alt?: string; width?: number; height?: number }

/**
 * Open Graph complet pour une page.
 *
 * Next remplace l'objet `openGraph` du layout dès qu'une page en déclare un :
 * sans ce helper, la page perd `siteName`, `locale` et l'image par défaut.
 */
export function buildOpenGraph({
  title,
  description,
  url,
  images,
  type = "website",
  publishedTime,
}: {
  title: string
  description?: string
  url: string
  images?: OgImage[] | null
  type?: "website" | "article"
  publishedTime?: string
}): NonNullable<Metadata["openGraph"]> {
  const og = {
    siteName: "Reyssac Bois",
    locale: "fr_FR",
    title,
    description,
    url,
    images: images?.length ? images : [DEFAULT_OG_IMAGE],
  }
  return type === "article" ? { ...og, type: "article", publishedTime } : { ...og, type: "website" }
}

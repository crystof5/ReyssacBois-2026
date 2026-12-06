import { absoluteUrl } from "@/lib/seo"
import {
  AGEN_AREA_CITIES,
  BUSINESS,
  DELIVERY_DEPARTMENTS,
  EXTENDED_DELIVERY_CITIES,
} from "@/lib/business"
import { getFeaturedCategoryLinks } from "@/lib/featuredCategories"
import { DEFAULT_OG_IMAGE } from "@/lib/meta"

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // `<` échappé : empêche toute fermeture prématurée de la balise script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

export const BUSINESS_ID = `${absoluteUrl("/")}#business`
export const WEBSITE_ID = `${absoluteUrl("/")}#website`

function sameAsUrls(): string[] {
  return [
    BUSINESS.googleBusinessUrl,
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  ]
    .map((v) => (v ?? "").trim())
    .filter((v) => /^https?:\/\//i.test(v))
}

export async function LocalBusinessJsonLd() {
  const { address, geo, openingHours } = BUSINESS
  const featured = await getFeaturedCategoryLinks()

  const business = {
    "@type": ["HomeAndConstructionBusiness", "Store"],
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description:
      "Vente et négoce de bois à Boé, aux portes d'Agen (ancienne scierie familiale fondée en 1850) : bois de charpente, contreplaqués et panneaux, bois de menuiserie et d'ébénisterie, bois exotiques, parquet, lambris, bardage, terrasses, quincaillerie. Découpe sur mesure, fabrication sur mesure et livraison en Lot-et-Garonne, Gers et Tarn-et-Garonne.",
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo-reyssac-bois.png"),
      width: 512,
      height: 512,
    },
    image: [absoluteUrl(DEFAULT_OG_IMAGE.url), absoluteUrl("/logo-reyssac-bois.png")],
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    foundingDate: String(BUSINESS.foundingYear),
    identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: BUSINESS.siret },
    vatID: BUSINESS.vatId,
    currenciesAccepted: "EUR",
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      postalCode: address.postalCode,
      addressLocality: address.city,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    hasMap: BUSINESS.googleBusinessUrl,
    openingHoursSpecification: openingHours.slots.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: openingHours.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    areaServed: [
      ...AGEN_AREA_CITIES.map((name) => ({ "@type": "City", name })),
      ...DELIVERY_DEPARTMENTS.map((d) => ({
        "@type": "AdministrativeArea",
        name: `${d.name} (${d.code})`,
      })),
      ...EXTENDED_DELIVERY_CITIES.map((name) => ({ "@type": "City", name })),
    ],
    knowsAbout: [
      "Contreplaqué",
      "Bois de charpente",
      "Poutres et poteaux bois",
      "Madriers et bastaings",
      "Solives et chevrons",
      "Bois de menuiserie",
      "Bois exotiques",
      "Sapin du Nord",
      "Panneaux bois (OSB, MDF, aggloméré, lamellé-collé)",
      "Parquet",
      "Lambris",
      "Bardage bois",
      "Terrasse bois",
      "Planches de coffrage",
      "Tasseaux et moulures",
      "Portes et blocs-portes",
      "Quincaillerie",
      "Débit et sciage du bois sur liste",
      "Découpe de panneaux sur mesure",
      "Fabrication sur mesure",
      "Livraison de bois",
    ],
    // Familles de produits (liens vers les pages catégories) : aide moteurs et IA
    // à relier l'établissement à ce qu'il vend.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catalogue bois Reyssac Bois",
      url: absoluteUrl("/produits"),
      itemListElement: featured.map((l) => ({
        "@type": "OfferCatalog",
        name: l.label,
        url: absoluteUrl(l.href),
      })),
    },
    sameAs: sameAsUrls(),
  }

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: BUSINESS.name,
    inLanguage: "fr-FR",
    publisher: { "@id": BUSINESS_ID },
  }

  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [business, website] }} />
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  }
  return <JsonLd data={data} />
}

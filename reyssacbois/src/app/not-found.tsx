import Link from "next/link"
import type { Metadata } from "next"
import Container from "@/components/ui/Container"
import { BUSINESS } from "@/lib/business"
import { getFeaturedCategoryLinks } from "@/lib/featuredCategories"

// Pas de `robots` ici : Next ajoute déjà <meta name="robots" content="noindex"> aux 404.
export const metadata: Metadata = {
  title: "Page introuvable",
}

/**
 * 404 en français : un lien mort (ancienne URL, fiche supprimée) renvoie vers le catalogue
 * au lieu de la page anglaise par défaut de Next, sans issue pour le visiteur.
 */
export default async function NotFound() {
  const links = await getFeaturedCategoryLinks().catch(() => [])

  return (
    <Container className="flex-1 py-8 sm:py-14">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/15 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
        <p className="text-xs font-semibold tracking-wide text-green-800/90">ERREUR 404</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-4xl">Cette page n&apos;existe plus</h1>
        <p className="mt-4 text-base leading-relaxed text-gray-700 sm:text-lg">
          Le produit ou la page que vous cherchez a peut-être été déplacé. Notre catalogue est toujours
          là, et l&apos;équipe du dépôt de Boé peut vous renseigner par téléphone.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            href="/categories"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-green-800 px-4 py-3 font-semibold text-white hover:bg-green-900"
          >
            Voir le catalogue
          </Link>
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-green-800/30 bg-white px-4 py-3 font-semibold text-green-900 hover:bg-green-50"
          >
            {BUSINESS.phoneDisplay}
          </a>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-800 hover:bg-gray-50"
          >
            Accueil
          </Link>
        </div>

        {links.length ? (
          <nav aria-label="Produits les plus demandés" className="mt-8">
            <h2 className="text-lg font-bold text-gray-900">Produits les plus demandés</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
              {links.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={l.href}
                    className="inline-block py-1.5 text-green-800 underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </Container>
  )
}

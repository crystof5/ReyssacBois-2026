/**
 * Cookie « indice » NON sensible (lisible en JS) posé à la connexion admin.
 *
 * Il sert uniquement à afficher le lien « Administration » dans la navbar côté client,
 * ce qui permet de servir les pages publiques depuis le cache CDN (ISR) : la navbar n'a
 * plus besoin de lire le cookie de session côté serveur.
 * La sécurité reste assurée par le cookie de session httpOnly (middleware + requireAdmin).
 */
export const ADMIN_HINT_COOKIE = "rb_admin_hint"

export function hasAdminHintCookie(): boolean {
  if (typeof document === "undefined") return false
  return document.cookie.split(";").some((c) => c.trim().startsWith(`${ADMIN_HINT_COOKIE}=1`))
}

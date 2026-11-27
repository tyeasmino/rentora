export type NavLink = {
  label: string
  href: string
}

/** Primary links shared by the desktop navbar and the mobile sheet. */
export const mainNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipment" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
]

export function isActiveLink(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

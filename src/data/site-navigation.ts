/** Primary navigation, shared by header and mobile nav for crawl consistency. */

export type NavItem = { name: string; href: string };

/** Keep header to conversion paths only — Blog, About, Locations live in the footer. */
export const PRIMARY_NAV: NavItem[] = [
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export const SOLUTION_NAV: NavItem[] = [
  { name: "Body corporates", href: "/solutions/for-body-corporates" },
  { name: "Developers", href: "/solutions/for-developers" },
  { name: "Homeowners", href: "/solutions/for-homeowners" },
];

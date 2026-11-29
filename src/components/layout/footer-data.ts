/** Shared footer copy and navigation (single source for all layout variants). */

import { nap } from "@/lib/nap";

export const FOOTER_TAGLINE =
  "Gauteng painting contractors for interiors, exteriors, roofs, and industrial programmes — with independent QA on agreed scopes.";

export const FOOTER_LOGO_PATH =
  "m423.5,40h-0.5v-8.5c0-17.369-14.131-31.5-31.5-31.5h-288c-17.369,0-31.5,14.131-31.5,31.5v8.5h-0.5c-12.958,0-23.5,10.542-23.5,23.5v8.5h-0.5c-17.369,0-31.5,14.131-31.5,31.5v64c0,17.369 14.131,31.5 31.5,31.5h176c9.098,0 16.5,7.402 16.5,16.5v16.5h-8.5c-12.958,0-23.5,10.542-23.5,23.5v168c0,21.78 17.72,39.5 39.5,39.5s39.5-17.72 39.5-39.5v-168c0-12.958-10.542-23.5-23.5-23.5h-8.5v-16.5c0-17.369-14.131-31.5-31.5-31.5h-176c-9.098,0-16.5-7.402-16.5-16.5v-64c0-9.098 7.402-16.5 16.5-16.5h0.5v8.5c0,12.958 10.542,23.5 23.5,23.5h0.5v8.5c0,17.369 14.131,31.5 31.5,31.5h288c17.369,0 31.5-14.131 31.5-31.5v-8.5h0.5c12.958,0 23.5-10.542 23.5-23.5v-32c0-12.958-10.542-23.5-23.5-23.5zm-176,408c-13.509,0-24.5-10.99-24.5-24.5v-144.5h49v144.5c0,13.51-10.991,24.5-24.5,24.5zm24.5-192.5v8.5h-49v-8.5c0-4.687 3.813-8.5 8.5-8.5h32c4.687,0 8.5,3.813 8.5,8.5zm-200.5-151.5c-4.687,0-8.5-3.813-8.5-8.5v-32c0-4.687 3.813-8.5 8.5-8.5h0.5v49h-0.5zm336.5,23.5c0,9.098-7.402,16.5-16.5,16.5h-288c-9.098,0-16.5-7.402-16.5-16.5v-96c0-9.098 7.402-16.5 16.5-16.5h288c9.098,0 16.5,7.402 16.5,16.5v96zm24-32c0,4.687-3.813,8.5-8.5,8.5h-0.5v-49h0.5c4.687,0 8.5,3.813 8.5,8.5v32zM247.5,416c-1.98,0-3.91,0.8-5.3,2.2-1.4,1.39-2.2,3.319-2.2,5.3 0,1.97 0.8,3.91 2.2,5.3 1.39,1.4 3.33,2.2 5.3,2.2 1.97,0 3.91-0.8 5.3-2.2 1.4-1.4 2.2-3.33 2.2-5.3 0-1.971-0.8-3.91-2.2-5.3-1.39-1.4-3.33-2.2-5.3-2.2z";

export const FOOTER_QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About us" },
  { href: "/locations", label: "Locations" },
  { href: "/projects", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/accreditations", label: "Accreditations" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_SOLUTION_LINKS = [
  { href: "/solutions/for-body-corporates", label: "Body corporates" },
  { href: "/solutions/for-developers", label: "Developers" },
  { href: "/solutions/for-homeowners", label: "Homeowners" },
] as const;

export const FOOTER_LOCATION_LINKS = [
  { href: "/locations/east-rand", label: "East Rand" },
  { href: "/locations/west-rand", label: "West Rand" },
  { href: "/locations/south-rand", label: "South Rand" },
  { href: "/locations/central", label: "Central Gauteng" },
  { href: "/locations/sandton", label: "Sandton" },
] as const;

export const FOOTER_SERVICE_LINKS = [
  { href: "/painting-services", label: "All painting services" },
  { href: "/painting/interior-painting", label: "Interior painting" },
  { href: "/painting/external-walls", label: "Exterior walls" },
  { href: "/painting/roof-painting", label: "Roof painting" },
  { href: "/painting/body-corporate", label: "Body corporate painting" },
  { href: "/painting/industrial", label: "Industrial painting" },
  { href: "/painting/warehouse-painting", label: "Warehouse painting" },
  { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
  { href: "/access-solutions/rope-access-painting", label: "Rope access" },
] as const;

export const FOOTER_PHONE = {
  tel: nap.phone.tel,
  display: nap.phone.display,
  label: nap.contactName,
};

export const FOOTER_EMAIL = {
  mailto: nap.email.mailto,
  display: nap.email.display,
  label: "Quotes",
};

export const FOOTER_ADDRESS = nap.address;

export const FOOTER_SERVICE_REGIONS = nap.serviceRegions;

export const FOOTER_SOCIAL = [
  { href: nap.social.facebook, label: "Facebook", key: "fb" },
  { href: nap.social.linkedin, label: "LinkedIn", key: "in" },
  { href: nap.whatsapp, label: "WhatsApp", key: "wa" },
] as const;

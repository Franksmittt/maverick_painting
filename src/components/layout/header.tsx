// src/components/layout/header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { MaverickWordmark } from "@/components/brand/maverick-wordmark";
import { PRIMARY_NAV } from "@/data/site-navigation";
import { nap } from "@/lib/nap";
import { cn } from "@/lib/utils";

export function Header() {
  const navItems = PRIMARY_NAV;

  return (
    <header
      id="header-nav"
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        "bg-footer-dark/95 backdrop-blur-sm",
        "shadow-md shadow-black/25",
      )}
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-20">
          <div className="flex flex-shrink-0 items-center gap-2 rounded-lg p-1">
            <svg
              className="h-7 w-7 shrink-0 origin-bottom text-secondary fill-current motion-reduce:animate-none animate-roller-wiggle-slow"
              height="800px"
              width="800px"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 463 463"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              enableBackground="new 0 0 463 463"
              aria-hidden
            >
              <g>
                <path d="m423.5,40h-0.5v-8.5c0-17.369-14.131-31.5-31.5-31.5h-288c-17.369,0-31.5,14.131-31.5,31.5v8.5h-0.5c-12.958,0-23.5,10.542-23.5,23.5v8.5h-0.5c-17.369,0-31.5,14.131-31.5,31.5v64c0,17.369 14.131,31.5 31.5,31.5h176c9.098,0 16.5,7.402 16.5,16.5v16.5h-8.5c-12.958,0-23.5,10.542-23.5,23.5v168c0,21.78 17.72,39.5 39.5,39.5s39.5-17.72 39.5-39.5v-168c0-12.958-10.542-23.5-23.5-23.5h-8.5v-16.5c0-17.369-14.131-31.5-31.5-31.5h-176c-9.098,0-16.5-7.402-16.5-16.5v-64c0-9.098 7.402-16.5 16.5-16.5h0.5v8.5c0,12.958 10.542,23.5 23.5,23.5h0.5v8.5c0,17.369 14.131,31.5 31.5,31.5h288c17.369,0 31.5-14.131 31.5-31.5v-8.5h0.5c12.958,0 23.5-10.542 23.5-23.5v-32c0-12.958-10.542-23.5-23.5-23.5zm-176,408c-13.509,0-24.5-10.99-24.5-24.5v-144.5h49v144.5c0,13.51-10.991,24.5-24.5,24.5zm24.5-192.5v8.5h-49v-8.5c0-4.687 3.813-8.5 8.5-8.5h32c4.687,0 8.5,3.813 8.5,8.5zm-200.5-151.5c-4.687,0-8.5-3.813-8.5-8.5v-32c0-4.687 3.813-8.5 8.5-8.5h0.5v49h-0.5zm336.5,23.5c0,9.098-7.402,16.5-16.5,16.5h-288c-9.098,0-16.5-7.402-16.5-16.5v-96c0-9.098 7.402-16.5 16.5-16.5h288c9.098,0 16.5,7.402 16.5,16.5v96zm24-32c0,4.687-3.813,8.5-8.5,8.5h-0.5v-49h0.5c4.687,0 8.5,3.813 8.5,8.5v32z" />
                <path d="m247.5,416c-1.98,0-3.91,0.8-5.3,2.2-1.4,1.39-2.2,3.319-2.2,5.3 0,1.97 0.8,3.91 2.2,5.3 1.39,1.4 3.33,2.2 5.3,2.2 1.97,0 3.91-0.8 5.3-2.2 1.4-1.4 2.2-3.33 2.2-5.3 0-1.971-0.8-3.91-2.2-5.3-1.39-1.4-3.33-2.2-5.3-2.2z" />
              </g>
            </svg>
            <MaverickWordmark className="hidden sm:inline-flex" />
            <MaverickWordmark className="sm:hidden" showPainters={false} />
          </div>

          <nav className="hidden md:flex flex-grow justify-center px-4 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white/90 hover:text-secondary transition duration-300 font-medium py-2 px-4 rounded-lg"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link
              href={nap.phone.tel}
              aria-label={`Call ${nap.contactName} on ${nap.phone.display}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-secondary hover:text-secondary"
            >
              <Phone className="h-5 w-5" aria-hidden />
            </Link>

            <Button
              asChild
              className="bg-whatsapp-green hover:bg-[#25C356] text-primary font-bold py-3 px-5 rounded-lg shadow-xl transition duration-300 whitespace-nowrap"
            >
              <a
                href={nap.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Image
                  src="/images/WhatsApp.svg.webp"
                  alt=""
                  className="w-5 h-5"
                  width={20}
                  height={20}
                  priority
                />
                <span>WhatsApp</span>
              </a>
            </Button>
          </div>

          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

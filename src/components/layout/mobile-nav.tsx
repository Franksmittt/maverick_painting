// src/components/layout/mobile-nav.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { PRIMARY_NAV } from "@/data/site-navigation";
import { nap } from "@/lib/nap";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="text-white hover:text-secondary p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary ml-auto"
        onClick={toggleMenu}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      <div
        className={cn(
          "fixed inset-0 top-20 z-40 transition-transform duration-300 ease-in-out lg:hidden",
          "bg-footer-dark",
          "overflow-y-auto",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <nav className="flex flex-col border-t border-gray-700/50">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block px-4 py-4 text-lg font-medium text-white hover:bg-black/50"
              onClick={toggleMenu}
            >
              {item.name}
            </Link>
          ))}

          <div className="mt-2 space-y-1 border-t border-gray-700/50 pt-2">
            <Link
              href={nap.phone.tel}
              className="flex items-center gap-3 px-4 py-4 text-base font-medium text-white hover:bg-black/50"
              onClick={toggleMenu}
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden />
              Call {nap.phone.display}
            </Link>

            <Link
              href={nap.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-4 text-base font-medium text-tertiary hover:bg-black/50"
              onClick={toggleMenu}
            >
              <Image
                src="/images/WhatsApp.svg.webp"
                alt=""
                className="h-5 w-5"
                width={20}
                height={20}
              />
              WhatsApp us
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

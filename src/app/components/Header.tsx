"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              Stykka
            </Link>
            <nav className="hidden md:flex items-center gap-5 text-sm">
              <Link href="#" className="hover:opacity-70 transition-opacity">SHOP</Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">Collections</Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">Products</Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">About</Link>
              <Link href="#start" className="hover:opacity-70 transition-opacity">Start building</Link>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-5 text-sm">
            <Link href="#" className="hover:opacity-70 transition-opacity">Account</Link>
            <Link href="#" className="hover:opacity-70 transition-opacity">Favourites</Link>
            <button className="rounded-full border border-black/10 px-4 py-1.5 text-sm hover:bg-black hover:text-white transition-colors">
              Menu
            </button>
          </div>

          <button
            className="md:hidden inline-flex items-center rounded-md border border-black/10 px-3 py-2 text-sm"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-nav" className="md:hidden border-t border-black/5 bg-white">
          <div className="px-4 py-4 grid gap-3 text-sm">
            <Link href="#" className="py-1">SHOP</Link>
            <Link href="#" className="py-1">Collections</Link>
            <Link href="#" className="py-1">Products</Link>
            <Link href="#" className="py-1">About</Link>
            <Link href="#start" className="py-1">Start building</Link>
            <div className="h-px bg-black/5 my-2" />
            <Link href="#" className="py-1">Account</Link>
            <Link href="#" className="py-1">Favourites</Link>
          </div>
        </div>
      )}
    </header>
  );
}



"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
        
        {/* Logo */}
        <Image
          src="/images/imaara-logo.png"
          alt="Imaara Mall Logo"
            width={80}
            height={80}
        />
        <h1 className="text-2xl font-semibold tracking-widest">
          IMAARA MALL
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li><Link href="#">WHAT'S NEW</Link></li>
          <li><Link href="#">SHOP</Link></li>
          <li><Link href="#">DINE</Link></li>
          <li><Link href="#">ENTERTAIN</Link></li>
          <li><Link href="#">PLAN YOUR VISIT</Link></li>
        </ul>

        {/* Right side */}
        <div className="text-sm">
          <span className="cursor-pointer">Search</span>
        </div>

      </div>
    </nav>
  );
}
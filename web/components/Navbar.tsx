
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [token, setToken] = useState<string | null>(null);
  useEffect(()=>{ setToken(localStorage.getItem('token')); },[]);
  return (
    <nav className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-semibold">ElectroMarket</Link>
        <div className="flex items-center gap-4">
          <Link href="/categories">Categories</Link>
          <Link href="/live-bids">Live Bids</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/about">About</Link>
          {token ? (
            <Link href="/seller/new-listing" className="btn">New Listing</Link>
          ) : (
            <Link href="/auth/login" className="btn">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}

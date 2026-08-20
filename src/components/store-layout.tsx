'use client';

import type { ReactNode } from 'react';
import Navbar from '@/components/navbar';
import CartDrawer from '@/components/cart-drawer';
import Footer from '@/components/footer';

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
      <CartDrawer />
    </div>
  );
}
'use client';

import Navbar from '@/components/navbar';
import CartDrawer from '@/components/cart-drawer';
import HomePage from '@/components/home-page';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex-1">
        <HomePage />
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}

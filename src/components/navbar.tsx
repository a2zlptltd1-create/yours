'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useNavStore, type PageType } from '@/store/nav-store';
import { useCartStore } from '@/store/cart-store';

const navLinks: { label: string; page: PageType }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop', page: 'shop' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar() {
  const { currentPage, navigate } = useNavStore();
  const { openCart, totalItems } = useCartStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-light-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <button
            onClick={() => navigate('home')}
            className="group flex flex-col items-center"
          >
            <span className="text-2xl font-bold tracking-[0.3em] text-charcoal transition-colors duration-300 group-hover:text-gold md:text-3xl">
              YOURS
            </span>
            <span className="text-[0.5rem] tracking-[0.4em] text-warm-gray uppercase">
              Store
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`relative text-sm font-medium uppercase tracking-widest transition-colors duration-300 ${
                  currentPage === link.page
                    ? 'text-charcoal'
                    : 'text-warm-gray hover:text-charcoal'
                }`}
              >
                {link.label}
                {currentPage === link.page && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-charcoal hover:text-gold hover:bg-transparent"
            >
              <Search className="size-5" />
              <span className="sr-only">Search</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative text-charcoal hover:text-gold hover:bg-transparent"
              onClick={openCart}
            >
              <ShoppingBag className="size-5" />
              {totalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-white"
                >
                  {totalItems()}
                </motion.span>
              )}
              <span className="sr-only">Shopping Bag</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-charcoal hover:text-gold hover:bg-transparent md:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader className="pt-8">
                  <SheetTitle className="text-xl font-bold tracking-[0.2em] text-charcoal">
                    YOURS
                  </SheetTitle>
                </SheetHeader>
                <Separator className="my-4" />
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <button
                      key={link.page}
                      onClick={() => {
                        navigate(link.page);
                        setMobileOpen(false);
                      }}
                      className={`rounded-lg px-4 py-3 text-left text-sm font-medium uppercase tracking-widest transition-all duration-200 ${
                        currentPage === link.page
                          ? 'bg-cream text-gold'
                          : 'text-warm-gray hover:bg-cream/60 hover:text-charcoal'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}

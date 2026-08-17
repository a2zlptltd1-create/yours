'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useNavStore } from '@/store/nav-store';
import HeroSection from '@/components/hero-section';
import FeaturedProducts from '@/components/featured-products';
import CategoryHighlights from '@/components/category-highlights';
import TestimonialsSection from '@/components/testimonials-section';
import CategoryProductsSection from '@/components/category-products-section';
import NewsletterSection from '@/components/newsletter-section';
import ShopPage from '@/components/shop-page';
import AboutPage from '@/components/about-page';
import ContactPage from '@/components/contact-page';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: 'easeIn' } },
};

export default function HomePage() {
  const { currentPage } = useNavStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroSection />
            <FeaturedProducts />
            <CategoryHighlights />
            <TestimonialsSection />
            <CategoryProductsSection />
            <NewsletterSection />
          </>
        );
      case 'shop':
        return <ShopPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

import HeroSection from '@/components/hero-section';
import FeaturedProducts from '@/components/featured-products';
import CategoryHighlights from '@/components/category-highlights';
import TestimonialsSection from '@/components/testimonials-section';
import CategoryProductsSection from '@/components/category-products-section';
import NewsletterSection from '@/components/newsletter-section';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturedProducts />
      <CategoryHighlights />
      <TestimonialsSection />
      <CategoryProductsSection />
      <NewsletterSection />
    </main>
  );
}

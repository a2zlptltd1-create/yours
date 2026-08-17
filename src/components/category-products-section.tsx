'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, categories } from '@/data/products';
import { useNavStore } from '@/store/nav-store';

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const gridContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const gridItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function CategoryProductsSection() {
  const { navigate } = useNavStore();

  // Build a map of category name -> products
  const categoryProductMap = categories
    .map((cat) => ({
      name: cat.name,
      products: products.filter((p) => p.category === cat.name),
    }))
    .filter((cat) => cat.products.length > 0);

  return (
    <section className="pt-16 md:pt-20 pb-8">
      {categoryProductMap.map((category, catIndex) => {
        const isEven = catIndex % 2 === 1;
        const isFirst = catIndex === 0;
        return (
          <motion.div
            key={category.name}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className={`${isFirst ? 'pt-16 md:pt-20' : 'py-12 md:py-16'} ${isEven ? 'bg-[#F8FAFC]' : 'bg-white'}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="mb-8 md:mb-10">
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-slate">
                  {category.name}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-teal md:text-3xl">
                  {category.name} Collection
                </h2>
              </div>

              {/* Product Grid */}
              <motion.div
                variants={gridContainerVariants}
                className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4"
              >
                {category.products.map((product) => (
                  <motion.div
                    key={product.id}
                    variants={gridItemVariants}
                    className="group overflow-hidden rounded-lg border border-light-border bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-teal/10"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-[#F8FAFC]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    {/* Product Name */}
                    <div className="py-3 text-center">
                      <span className="text-sm font-medium text-body-text">
                        {product.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        );
      })}

      {/* Browse All Products Button */}
      <div className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Button
            onClick={() => navigate('shop')}
            size="lg"
            className="group h-12 rounded-none bg-teal px-8 text-sm font-semibold uppercase tracking-[0.15em] text-white hover:bg-teal-light transition-all duration-300"
          >
            Browse All Products
            <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}

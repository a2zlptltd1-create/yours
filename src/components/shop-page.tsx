'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import ProductCard from '@/components/product-card';
import { products, categories } from '@/data/products';
import { useNavStore } from '@/store/nav-store';

const allCategories = ['All', ...categories.map((c) => c.name)];

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name-az', label: 'Name: A to Z' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export default function ShopPage({
  eyebrow = 'Browse Collection',
  title = 'Shop All',
}: {
  eyebrow?: string;
  title?: string;
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const { searchQuery } = useNavStore();

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    // Filter
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
      result = result.filter((p) =>
        [p.name, p.category, p.description].some((value) =>
          value.toLowerCase().includes(query),
        ),
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section className="min-h-screen bg-white pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8 md:mb-10">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-teal">
            {eyebrow}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-teal md:text-4xl">
            {title}
          </h1>
        </div>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <SlidersHorizontal className="size-4 text-slate mr-1 flex-shrink-0" />
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 rounded-none px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-teal text-white'
                    : 'bg-[#F8FAFC] text-slate hover:bg-teal hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] rounded-none border-light-border text-xs uppercase tracking-wider">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-xs"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Product Count */}
        <p className="mb-6 text-sm text-slate">
          Showing{' '}
          <span className="font-medium text-body-text">
            {filteredAndSorted.length}
          </span>{' '}
          {filteredAndSorted.length === 1 ? 'product' : 'products'}
        </p>

        {/* Product Grid */}
        <motion.div
          key={`${activeCategory}-${sortBy}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredAndSorted.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredAndSorted.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-lg font-medium text-teal">
              No products found
            </p>
            <p className="mt-1 text-sm text-slate">
              Try a different search or category filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

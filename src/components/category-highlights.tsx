'use client';

import { motion } from 'framer-motion';
import { categories } from '@/data/products';
import { useNavStore } from '@/store/nav-store';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function CategoryHighlights() {
  const { navigate, setSearchQuery } = useNavStore();

  return (
    <section className="bg-[#F8FAFC] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-teal">
            Explore
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-teal md:text-4xl">
            Shop by Category
          </h2>
        </div>

        {/* Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 gap-4 md:gap-6 sm:grid-cols-3 lg:grid-cols-4"
        >
          {categories.map((category) => (
            <motion.button
              key={category.name}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSearchQuery(category.name);
                navigate('shop');
              }}
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              {/* Background Image */}
              <img
                src={category.image}
                alt={category.name}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 transition-colors duration-500 group-hover:from-black/60 group-hover:via-black/20" />
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                <span className="text-2xl mb-2 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  {category.icon}
                </span>
                <span className="text-sm font-semibold uppercase tracking-wider text-white text-center">
                  {category.name}
                </span>
                <div className="mt-2 h-px w-8 bg-teal/0 transition-all duration-500 group-hover:w-12 group-hover:bg-teal" />
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

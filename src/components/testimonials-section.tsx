'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/products';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Testimonials
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group relative rounded-xl border border-light-border bg-white p-6 transition-all duration-500 hover:border-gold/30 hover:shadow-lg"
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gold/0 transition-all duration-500 group-hover:bg-gold" />

              {/* Quote icon */}
              <Quote className="size-6 text-gold/20 mb-4" />

              {/* Quote Text */}
              <p className="text-sm leading-relaxed text-warm-gray mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-3.5 ${
                      i < testimonial.rating
                        ? 'fill-gold text-gold'
                        : 'fill-light-border text-light-border'
                    }`}
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-cream text-xs font-bold uppercase text-charcoal ring-1 ring-gold/20">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-warm-gray">Verified Buyer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

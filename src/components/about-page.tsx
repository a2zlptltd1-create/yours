'use client';

import { motion, type Variants } from 'framer-motion';
import { Gem, ShieldCheck, Lightbulb, Heart, Leaf, Award, Globe, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Gem,
    title: 'Quality & Craftsmanship',
    description:
      'Every product in our collection is hand-selected for its exceptional quality. We partner with artisans and renowned brands who share our commitment to excellence in materials and craftsmanship.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & Authenticity',
    description:
      'All items are 100% authentic and sourced directly from authorized distributors. We stand behind every purchase with our authenticity guarantee and hassle-free return policy.',
  },
  {
    icon: Lightbulb,
    title: 'Style & Innovation',
    description:
      'Stay ahead of the curve with our curated selection of the latest trends and timeless classics. Our style experts are constantly discovering new pieces that define modern luxury.',
  },
];

const values = [
  { icon: Heart, label: 'Passion for Excellence' },
  { icon: Leaf, label: 'Sustainable Sourcing' },
  { icon: Award, label: 'Premium Quality' },
  { icon: Globe, label: 'Global Community' },
  { icon: Sparkles, label: 'Timeless Elegance' },
  { icon: ShieldCheck, label: 'Customer First' },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-white pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-medium uppercase tracking-[0.25em] text-teal mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-teal sm:text-4xl md:text-5xl"
          >
            Redefining{' '}
            <span className="italic font-light text-teal-light">Luxury</span>{' '}
            Retail
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 mx-auto h-px w-16 bg-teal"
          />
        </div>

        {/* Our Story */}
        <div className="max-w-3xl mx-auto mb-24">
          <div className="space-y-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-base leading-relaxed text-body-text"
            >
              Yours Store was born from a simple yet powerful belief: everyone
              deserves access to authentic, premium products that elevate their
              everyday life. Founded in 2024, we set out to create a shopping
              experience that mirrors the quality and care of the products we
              curate.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base leading-relaxed text-body-text"
            >
              Our team of passionate curators travels the globe to discover
              exceptional fragrances, accessories, and fashion essentials. Each
              product in our collection is carefully vetted, ensuring it meets our
              rigorous standards for quality, authenticity, and style.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base leading-relaxed text-body-text"
            >
              At Yours Store, we believe that luxury is not just about price
              tags—it&apos;s about the experience. From our carefully designed
              packaging to our attentive customer service, every touchpoint is
              crafted to make you feel valued and inspired.
            </motion.p>
          </div>
        </div>

        {/* Why Choose Yours Store */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-teal">
              Why Us
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-teal md:text-4xl">
              Why Choose Yours Store
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group text-center rounded-xl border border-light-border bg-white p-8 transition-all duration-500 hover:border-teal/30 hover:shadow-lg"
              >
                <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-[#F8FAFC] transition-colors duration-300 group-hover:bg-teal/10">
                  <feature.icon className="size-6 text-teal" />
                </div>
                <h3 className="text-lg font-semibold text-body-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-body-text">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div className="bg-[#F8FAFC] -mx-4 px-4 py-16 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-teal">
                What Drives Us
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-teal md:text-4xl">
                Our Values
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {values.map((value, i) => (
                <motion.div
                  key={value.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="group flex flex-col items-center gap-3 rounded-lg border border-light-border bg-white p-6 transition-all duration-300 hover:border-teal/30 hover:shadow-md"
                >
                  <value.icon className="size-5 text-teal/60 transition-colors duration-300 group-hover:text-teal" />
                  <span className="text-xs font-medium uppercase tracking-wider text-body-text text-center">
                    {value.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

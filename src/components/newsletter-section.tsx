'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-cream py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-white shadow-sm">
            <Mail className="size-6 text-gold" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
            Stay in the Loop
          </h2>

          {/* Subtext */}
          <p className="mt-4 text-sm leading-relaxed text-warm-gray max-w-md mx-auto">
            Subscribe for exclusive offers, new arrivals, and style inspiration
            delivered directly to your inbox.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubscribe}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-0"
          >
            <div className="relative flex-1">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-none border-light-border bg-white pl-4 pr-4 text-sm placeholder:text-warm-gray/60 focus-visible:border-gold focus-visible:ring-gold/20"
              />
            </div>
            <Button
              type="submit"
              disabled={subscribed}
              className={`h-12 rounded-none px-8 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${
                subscribed
                  ? 'bg-green-600 hover:bg-green-600 text-white'
                  : 'bg-gold hover:bg-gold/90 text-white'
              }`}
            >
              {subscribed ? (
                'Subscribed!'
              ) : (
                <>
                  Subscribe
                  <Send className="ml-2 size-3.5" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-xs text-warm-gray/60">
            No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email }),
      });
      if (!response.ok) throw new Error('Unable to subscribe');
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubscribed(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-[#F8FAFC] py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-white shadow-sm">
            <Mail className="size-6 text-teal" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold tracking-tight text-teal md:text-4xl">
            Stay in the Loop
          </h2>

          {/* Subtext */}
          <p className="mt-4 text-sm leading-relaxed text-body-text max-w-md mx-auto">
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
                className="h-12 rounded-none border-light-border bg-white pl-4 pr-4 text-sm placeholder:text-slate/60 focus-visible:border-teal focus-visible:ring-teal/20"
              />
            </div>
            <Button
              type="submit"
              disabled={subscribed}
              className={`h-12 rounded-none px-8 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${
                subscribed
                  ? 'bg-green-600 hover:bg-green-600 text-white'
                  : 'bg-teal hover:bg-teal-light text-white'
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

          <p className="mt-4 text-xs text-slate/60">
            No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

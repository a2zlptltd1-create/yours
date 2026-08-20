'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...formData }),
      });
      if (!response.ok) throw new Error('Unable to send message');
      toast.success('Message sent!', {
        description: 'Thank you for reaching out. We will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      toast.error('Message not sent', {
        description: 'Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-white pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-medium uppercase tracking-[0.25em] text-teal mb-4"
          >
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-teal sm:text-4xl md:text-5xl"
          >
            Get in{' '}
            <span className="italic font-light text-teal-light">Touch</span>
          </motion.h1>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xl font-semibold text-teal mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-body-text">
                  Name
                </label>
                <Input
                  type="text"
                  placeholder="Your full name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="h-11 rounded-none border-light-border text-sm focus-visible:border-teal focus-visible:ring-teal/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-body-text">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="h-11 rounded-none border-light-border text-sm focus-visible:border-teal focus-visible:ring-teal/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-body-text">
                  Message
                </label>
                <Textarea
                  placeholder="How can we help you?"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="rounded-none border-light-border text-sm focus-visible:border-teal focus-visible:ring-teal/20"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="h-11 rounded-none bg-teal px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-teal-light transition-all duration-300"
              >
                {submitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 size-3.5" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Store Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="rounded-xl border border-light-border bg-white p-6 space-y-6">
              <h2 className="text-xl font-semibold text-teal">
                Visit Our Store
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-teal/10">
                    <MapPin className="size-4 text-teal" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-body-text mb-1">
                      Address
                    </p>
                    <p className="text-sm text-body-text leading-relaxed">
                      202 Shaw Rd, South San Francisco,<br />
                      CA 94080, USA
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-teal/10">
                    <Phone className="size-4 text-teal" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-body-text mb-1">
                      Phone
                    </p>
                    <p className="text-sm text-body-text">(650) 555-0199</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-teal/10">
                    <Mail className="size-4 text-teal" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-body-text mb-1">
                      Email
                    </p>
                    <p className="text-sm text-body-text">hello@yoursstore.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-xl border border-light-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.635!2d-122.419!3d37.655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDM5JzE4LjAiTiAxMjLCsDI1JzA4LjQiVw!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yours Store Location"
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useNavStore, type PageType } from '@/store/nav-store';

const quickLinks: { label: string; page: PageType }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop', page: 'shop' },
  { label: 'Collections', page: 'collections' },
  { label: 'Our Story', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

const categoryLinks = [
  'Perfumes',
  'Shoes',
  'Watches',
  'Body Spray',
  'Wallets',
  'Sunglasses',
  'Crossbody Bags',
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

export default function Footer() {
  const { navigate } = useNavStore();

  return (
    <footer className="bg-teal text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold tracking-[0.3em] text-white">
              YOURS
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/60 max-w-xs">
              Curated luxury for the modern individual. Discover premium
              fragrances, accessories, and fashion essentials crafted for those
              who appreciate the finer things.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => {
                      navigate(link.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-sm text-white/60 transition-colors duration-200 hover:text-teal-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-6">
              Categories
            </h4>
            <ul className="space-y-3">
              {categoryLinks.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      navigate('shop');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-sm text-white/60 transition-colors duration-200 hover:text-teal-light"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-6">
              Contact Info
            </h4>
            <div className="space-y-3 text-sm text-white/60">
              <p className="leading-relaxed">
                202 Shaw Rd, South San Francisco,<br />
                CA 94080, USA
              </p>
              <p>
                <span className="text-teal-light">Phone:</span>{' '}
                (650) 555-0199
              </p>
              <p>
                <span className="text-teal-light">Email:</span>{' '}
                hello@yoursstore.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <Separator className="my-10 bg-white/10" />
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-teal-light/40 hover:text-teal-light hover:bg-teal-light/10"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/40">
            © 2026 Yours Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

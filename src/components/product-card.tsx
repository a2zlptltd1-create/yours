'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCartStore, type Product } from '@/store/cart-store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Card className="group overflow-hidden border-light-border bg-white py-0 gap-0 shadow-none hover:shadow-lg hover:shadow-teal/5 transition-shadow duration-500">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-[#F8FAFC]">
          <img
            src={product.image}
            alt={product.name}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />

          {/* Category Badge */}
          <Badge
            variant="secondary"
            className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-teal text-[10px] uppercase tracking-wider font-medium border-0"
          >
            {product.category}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-body-text leading-tight">
              {product.name}
            </h3>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-teal text-teal'
                    : 'fill-light-border text-light-border'
                }`}
              />
            ))}
            <span className="ml-1 text-xs text-slate">
              {product.rating}
            </span>
          </div>

          {/* Price + Add to Cart */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-lg font-semibold text-body-text">
              ${product.price.toFixed(2)}
            </span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className={`h-9 px-4 text-xs font-semibold uppercase tracking-wider rounded-none transition-all duration-300 ${
                added
                  ? 'bg-green-600 hover:bg-green-600 text-white'
                  : 'bg-teal hover:bg-teal-light text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="size-3.5 mr-1" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="size-3.5 mr-1" />
                  Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

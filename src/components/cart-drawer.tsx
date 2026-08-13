'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '@/store/cart-store';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        {/* Header */}
        <SheetHeader className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-semibold tracking-wide text-charcoal">
              Shopping Bag
            </SheetTitle>
            <span className="text-sm text-warm-gray">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </SheetHeader>

        <Separator />

        {/* Cart Items */}
        <ScrollArea className="flex-1">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-6">
              <div className="flex size-16 items-center justify-center rounded-full bg-cream mb-4">
                <ShoppingBag className="size-8 text-warm-gray" />
              </div>
              <p className="text-lg font-medium text-charcoal">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-warm-gray">
                Add some items to get started
              </p>
            </div>
          ) : (
            <div className="px-6 py-4 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, x: 100 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 rounded-lg bg-cream/50 p-3"
                  >
                    {/* Product Image */}
                    <div className="relative size-20 flex-shrink-0 overflow-hidden rounded-md bg-light-border">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-medium text-charcoal truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-warm-gray">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex-shrink-0 text-warm-gray transition-colors hover:text-red-500"
                        >
                          <X className="size-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex size-7 items-center justify-center rounded-full border border-light-border bg-white text-charcoal transition-colors hover:border-gold hover:text-gold"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium text-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="flex size-7 items-center justify-center rounded-full border border-light-border bg-white text-charcoal transition-colors hover:border-gold hover:text-gold"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="text-sm font-semibold text-charcoal">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        {items.length > 0 && (
          <>
            <Separator />
            <div className="px-6 py-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-warm-gray">Subtotal</span>
                <span className="text-lg font-semibold text-charcoal">
                  ${totalPrice().toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-warm-gray">
                Shipping and taxes calculated at checkout
              </p>
              <Button className="w-full bg-gold hover:bg-gold/90 text-white h-12 text-sm font-semibold uppercase tracking-wider rounded-none">
                Checkout
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

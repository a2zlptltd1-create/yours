'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/cart-store';
import StoreLayout from '@/components/store-layout';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart, hasHydrated } = useCartStore();
  const [placed, setPlaced] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'order', items, total: totalPrice() }),
      });
      if (!response.ok) throw new Error('Order could not be placed');
      clearCart();
      setPlaced(true);
    } catch {
      setError('Order could not be placed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (placed) {
    return (
      <StoreLayout>
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 pt-24">
        <div className="text-center">
          <CheckCircle2 className="mx-auto size-14 text-teal" />
          <h1 className="mt-5 text-3xl font-bold text-teal">Order received</h1>
          <p className="mt-2 text-slate">Thank you. We will confirm your order shortly.</p>
          <Button onClick={() => router.push('/')} className="mt-6 rounded-none bg-teal text-white hover:bg-teal-light">Continue Shopping</Button>
        </div>
      </main>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
    <main className="min-h-screen bg-white px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_360px]">
        <div>
          <button onClick={() => router.back()} className="mb-8 flex items-center gap-2 text-sm text-slate hover:text-teal">
            <ArrowLeft className="size-4" /> Back to shopping bag
          </button>
          <h1 className="text-3xl font-bold text-teal">Checkout</h1>
          {!hasHydrated ? (
            <p className="mt-8 text-slate">Loading your shopping bag...</p>
          ) : items.length === 0 ? (
            <div className="mt-8 border border-light-border p-8 text-center">
              <ShoppingBag className="mx-auto size-10 text-slate" />
              <p className="mt-4 font-medium text-teal">Your bag is empty</p>
              <Button onClick={() => router.push('/shop')} className="mt-5 rounded-none bg-teal text-white hover:bg-teal-light">Browse Products</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-4">
              <Input required placeholder="Full name" className="h-12 rounded-none" />
              <Input required type="email" placeholder="Email address" className="h-12 rounded-none" />
              <Input required placeholder="Shipping address" className="h-12 rounded-none" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input required placeholder="City" className="h-12 rounded-none" />
                <Input required placeholder="Postal code" className="h-12 rounded-none" />
              </div>
              {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
              <Button disabled={submitting} type="submit" className="h-12 w-full rounded-none bg-teal text-white hover:bg-teal-light">
                {submitting ? 'Placing Order...' : 'Place Order'}
              </Button>
            </form>
          )}
        </div>
        <aside className="h-fit border border-light-border p-6">
          <h2 className="text-lg font-semibold text-teal">Order Summary</h2>
          <div className="mt-5 space-y-3">
            {items.map((item) => <div key={item.id} className="flex justify-between gap-4 text-sm"><span>{item.name} x {item.quantity}</span><span>${(item.price * item.quantity).toFixed(2)}</span></div>)}
          </div>
          <div className="mt-6 flex justify-between border-t border-light-border pt-4 font-semibold"><span>Total</span><span>${totalPrice().toFixed(2)}</span></div>
        </aside>
      </div>
    </main>
    </StoreLayout>
  );
}

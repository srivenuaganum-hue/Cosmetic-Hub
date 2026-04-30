import { Layout } from "@/components/Layout";
import { useCart, useRemoveFromCart } from "@/hooks/use-cart";
import { Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Cart() {
  const { data: cartItems, isLoading } = useCart();
  const removeItem = useRemoveFromCart();

  const subtotal = cartItems?.reduce((sum, item) => sum + (Number(item.product.price) * item.quantity), 0) || 0;
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + shipping;

  if (isLoading) {
    return <Layout><div className="min-h-[60vh] flex items-center justify-center">Loading...</div></Layout>;
  }

  return (
    <Layout>
      <div className="container px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="font-display text-4xl font-bold mb-12 text-center">Your Shopping Bag</h1>

        {!cartItems || cartItems.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl max-w-3xl mx-auto">
            <p className="text-xl text-muted-foreground mb-8">Your bag is currently empty.</p>
            <Link href="/shop" className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold inline-flex items-center hover:bg-primary/90 transition-colors">
              Continue Shopping <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 p-6 bg-white border border-border rounded-2xl shadow-sm">
                  <div className="w-24 h-24 bg-secondary/20 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display font-bold text-lg">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-lg">${(Number(item.product.price) * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-xs text-muted-foreground">
                        ${Number(item.product.price).toFixed(2)} each
                      </p>
                      <button 
                        onClick={() => removeItem.mutate(item.id)}
                        disabled={removeItem.isPending}
                        className="text-destructive p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-border rounded-2xl p-8 shadow-sm sticky top-24">
                <h3 className="font-display text-xl font-bold mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between font-bold text-lg text-foreground">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full py-4 bg-foreground text-background rounded-xl font-bold text-lg hover:bg-primary transition-colors shadow-lg shadow-black/5">
                  Checkout
                </button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Taxes calculated at next step
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

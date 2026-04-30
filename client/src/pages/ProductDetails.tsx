import { Layout } from "@/components/Layout";
import { useProduct } from "@/hooks/use-products";
import { useAddToCart } from "@/hooks/use-cart";
import { useRoute } from "wouter";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Star, Truck, ShieldCheck } from "lucide-react";

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const id = params ? parseInt(params.id) : 0;
  
  const { data: product, isLoading } = useProduct(id);
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12 px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-square bg-muted rounded-3xl animate-pulse" />
            <div className="space-y-4">
              <div className="h-10 bg-muted rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-muted rounded w-1/4 animate-pulse" />
              <div className="h-32 bg-muted rounded w-full animate-pulse" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <p className="text-xl">Product not found.</p>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addToCart.mutate({ productId: product.id, quantity });
  };

  return (
    <Layout>
      <div className="container px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery (Simplified to single image for MVP) */}
          <div className="space-y-4">
            <div className="aspect-square bg-secondary/20 rounded-3xl overflow-hidden border border-border">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex text-accent">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span className="text-xs text-muted-foreground">(24 reviews)</span>
            </div>

            <h1 className="font-display text-4xl font-bold text-foreground mb-4">
              {product.name}
            </h1>
            
            <div className="text-3xl font-light text-primary mb-8">
              ${Number(product.price).toFixed(2)}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            {/* Actions */}
            <div className="space-y-6 pt-6 border-t border-border">
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-border rounded-xl">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-4 hover:text-primary transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-4 hover:text-primary transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending || product.stock === 0}
                  className="flex-1 py-4 bg-foreground text-background rounded-xl font-bold text-lg hover:bg-primary transition-colors shadow-lg hover:shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {addToCart.isPending ? "Adding..." : (
                    <>
                      <ShoppingBag size={20} /> Add to Cart
                    </>
                  )}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Truck size={20} className="text-primary" />
                  <span>Free shipping over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <ShieldCheck size={20} className="text-primary" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>

            {/* Accordions for Details */}
            <div className="mt-12 space-y-4">
              <div className="border rounded-xl p-5">
                <h3 className="font-display font-semibold mb-2">Ingredients</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.ingredients || "Natural botanical extracts, Aqua, Glycerin, Vitamin E, Jojoba Oil."}
                </p>
              </div>
              <div className="border rounded-xl p-5">
                <h3 className="font-display font-semibold mb-2">How to Use</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.howToUse || "Apply a small amount to clean skin morning and night. Massage gently until fully absorbed."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

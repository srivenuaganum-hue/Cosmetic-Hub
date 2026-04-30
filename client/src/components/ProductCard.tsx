import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@shared/schema";
import { useAddToCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useAddToCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart.mutate({ 
      productId: product.id, 
      quantity: 1 
    });
  };

  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/40 h-full flex flex-col"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary/20">
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {product.isFeatured && (
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-sm shadow-sm">
              Featured
            </span>
          )}
          <button 
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
            className="absolute bottom-4 right-4 bg-white text-foreground p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white focus:opacity-100 focus:translate-y-0 disabled:opacity-50"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <div className="mb-2">
            <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              {product.name}
            </h3>
            <p className="text-muted-foreground text-xs uppercase tracking-wide">
              Luxury Collection
            </p>
          </div>
          
          <div className="mt-auto flex items-center justify-between">
            <span className="font-body font-medium text-foreground">
              ${Number(product.price).toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

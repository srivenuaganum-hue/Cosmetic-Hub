import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useProducts, useCategories } from "@/hooks/use-products";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const { data: categories } = useCategories();

  const featuredProducts = products?.filter(p => p.isFeatured).slice(0, 4) || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Unsplash: Aesthetic pink cosmetic product arrangement */}
           <img 
             src="https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=2000&auto=format&fit=crop" 
             alt="Hero Background" 
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Unlock Your <br/>
              <span className="text-primary italic">Natural Glow</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Discover our curated collection of premium, sustainable beauty essentials designed to enhance your unique radiance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center">
                Shop Collection
              </Link>
              <Link href="/vendor" className="px-8 py-4 bg-white text-foreground border border-border rounded-xl font-semibold shadow-sm hover:bg-secondary/20 transition-all duration-300 text-center">
                Meet Our Brands
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground">Everything you need for your daily routine</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories?.slice(0, 4).map((cat, idx) => (
              <Link key={cat.id} href={`/shop?category=${cat.id}`} className="group">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="aspect-square relative rounded-2xl overflow-hidden mb-4"
                >
                  <img 
                    src={cat.imageUrl || `https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=400`} 
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                </motion.div>
                <h3 className="text-center font-display text-lg font-medium group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
            {/* Fallback if no categories yet */}
            {!categories?.length && Array(4).fill(0).map((_, i) => (
               <div key={i} className="aspect-square bg-muted rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">Trending Now</h2>
              <p className="text-muted-foreground">Our most loved products this week</p>
            </div>
            <Link href="/shop" className="hidden md:flex items-center text-primary font-medium hover:underline">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-[400px] bg-muted rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/shop" className="inline-flex items-center text-primary font-medium">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 border-t border-border/50">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6 text-primary">
                <Star size={24} fill="currentColor" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Sourced from the finest ingredients worldwide to ensure exceptional results.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6 text-primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Cruelty Free</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                We believe beauty should never come at the cost of our furry friends.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6 text-primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Eco-Conscious</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Sustainable packaging and ethical sourcing practices you can feel good about.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

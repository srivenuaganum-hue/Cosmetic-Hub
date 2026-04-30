import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useProducts, useCategories } from "@/hooks/use-products";
import { useVendors } from "@/hooks/use-vendors";
import { useState } from "react";
import { Filter, X } from "lucide-react";
import clsx from "clsx";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedVendor, setSelectedVendor] = useState<string | undefined>();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { data: products, isLoading } = useProducts({
    categoryId: selectedCategory,
    vendorId: selectedVendor
  });
  
  const { data: categories } = useCategories();
  const { data: vendors } = useVendors();

  return (
    <Layout>
      <div className="bg-secondary/30 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our range of premium skincare and beauty essentials.
          </p>
        </div>
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Mobile Filter Toggle */}
          <button 
            className="lg:hidden flex items-center justify-center gap-2 w-full py-3 border border-border rounded-xl font-medium"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={18} /> Filters
          </button>

          {/* Sidebar Filters */}
          <aside className={clsx(
            "lg:w-64 flex-shrink-0 lg:block",
            isFilterOpen ? "block" : "hidden"
          )}>
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="font-display text-lg font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(undefined)}
                    className={clsx(
                      "block text-sm w-full text-left py-1 hover:text-primary transition-colors",
                      !selectedCategory ? "text-primary font-bold" : "text-muted-foreground"
                    )}
                  >
                    All Products
                  </button>
                  {categories?.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(String(cat.id))}
                      className={clsx(
                        "block text-sm w-full text-left py-1 hover:text-primary transition-colors",
                        selectedCategory === String(cat.id) ? "text-primary font-bold" : "text-muted-foreground"
                      )}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Vendors */}
              <div>
                <h3 className="font-display text-lg font-bold mb-4">Brands</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedVendor(undefined)}
                    className={clsx(
                      "block text-sm w-full text-left py-1 hover:text-primary transition-colors",
                      !selectedVendor ? "text-primary font-bold" : "text-muted-foreground"
                    )}
                  >
                    All Brands
                  </button>
                  {vendors?.map((vendor) => (
                    <button
                      key={vendor.id}
                      onClick={() => setSelectedVendor(String(vendor.id))}
                      className={clsx(
                        "block text-sm w-full text-left py-1 hover:text-primary transition-colors",
                        selectedVendor === String(vendor.id) ? "text-primary font-bold" : "text-muted-foreground"
                      )}
                    >
                      {vendor.brandName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Filters Display */}
              {(selectedCategory || selectedVendor) && (
                <button
                  onClick={() => {
                    setSelectedCategory(undefined);
                    setSelectedVendor(undefined);
                  }}
                  className="text-xs text-destructive flex items-center gap-1 hover:underline"
                >
                  <X size={12} /> Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="h-[400px] bg-muted rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/30 rounded-2xl">
                <p className="text-lg text-muted-foreground">No products found matching your filters.</p>
                <button 
                  onClick={() => {
                    setSelectedCategory(undefined);
                    setSelectedVendor(undefined);
                  }}
                  className="mt-4 text-primary font-medium hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

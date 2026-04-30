import { Layout } from "@/components/Layout";
import { useProducts, useCreateProduct, useCategories } from "@/hooks/use-products";
import { useState } from "react";
import { Plus, Package, DollarSign, Image as ImageIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema } from "@shared/schema";
import { z } from "zod";

// Mock vendor ID for now
const VENDOR_ID = 1;

export default function VendorDashboard() {
  const [isCreating, setIsCreating] = useState(false);
  
  // Fetch products for THIS vendor (mocked)
  const { data: products } = useProducts({ vendorId: String(VENDOR_ID) });
  const { data: categories } = useCategories();
  const createProduct = useCreateProduct();

  const form = useForm({
    resolver: zodResolver(insertProductSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      stock: 0,
      imageUrl: "",
      ingredients: "",
      howToUse: "",
      vendorId: VENDOR_ID,
      categoryId: 1, // Default to first category
      isFeatured: false
    }
  });

  const onSubmit = (data: any) => {
    // Ensure numbers are numbers
    const payload = {
      ...data,
      price: Number(data.price),
      stock: Number(data.stock),
      vendorId: VENDOR_ID, // Force vendor ID
      categoryId: Number(data.categoryId)
    };
    
    createProduct.mutate(payload, {
      onSuccess: () => {
        setIsCreating(false);
        form.reset();
      }
    });
  };

  return (
    <Layout>
      <div className="bg-foreground text-background py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold mb-2">Vendor Dashboard</h1>
          <p className="text-white/60">Manage your products and orders</p>
        </div>
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-display text-2xl font-bold">Your Products</h2>
          <button 
            onClick={() => setIsCreating(true)}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-xl font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Create Form Modal */}
        {isCreating && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl">
              <h2 className="font-display text-2xl font-bold mb-6">Add New Product</h2>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Product Name</label>
                    <input {...form.register("name")} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                    {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message as string}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select {...form.register("categoryId")} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none">
                      {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea {...form.register("description")} rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Price ($)</label>
                    <input type="number" step="0.01" {...form.register("price", { valueAsNumber: true })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stock</label>
                    <input type="number" {...form.register("stock", { valueAsNumber: true })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <input {...form.register("imageUrl")} placeholder="https://..." className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t">
                  <button 
                    type="button" 
                    onClick={() => setIsCreating(false)}
                    className="px-6 py-2 border border-border rounded-xl font-medium hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={createProduct.isPending}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
                  >
                    {createProduct.isPending ? "Creating..." : "Create Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Product List */}
        <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-muted/30 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-sm">Product</th>
                <th className="text-left py-4 px-6 font-semibold text-sm">Price</th>
                <th className="text-left py-4 px-6 font-semibold text-sm">Stock</th>
                <th className="text-left py-4 px-6 font-semibold text-sm">Status</th>
                <th className="text-right py-4 px-6 font-semibold text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((product) => (
                <tr key={product.id} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-secondary/20 overflow-hidden">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-mono">${Number(product.price).toFixed(2)}</td>
                  <td className="py-4 px-6">{product.stock}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {product.stock > 0 ? "Active" : "OOS"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-primary hover:underline text-sm font-medium">Edit</button>
                  </td>
                </tr>
              ))}
              {(!products || products.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-muted-foreground">
                    No products yet. Add your first one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

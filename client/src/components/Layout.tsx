import { Link, useLocation } from "wouter";
import { ShoppingBag, Search, User, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@assets/logo_1766155049462.png";
import { useCart } from "@/hooks/use-cart";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const { data: cartItems } = useCart();

  const cartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/vendor", label: "Vendors" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-xs font-medium tracking-wide">
        FREE SHIPPING ON ALL ORDERS OVER $50
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 w-auto object-contain" />
              <span className="font-display text-xl font-bold tracking-tight hidden sm:block">
                Key Secure Foundation
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === link.href ? "text-primary border-b-2 border-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Search size={20} />
              </button>
              <Link href="/auth" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <User size={20} />
              </Link>
              <Link href="/cart" className="p-2 text-muted-foreground hover:text-primary transition-colors relative">
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-border overflow-hidden"
            >
              <div className="px-4 py-4 space-y-4 flex flex-col">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-medium text-foreground py-2 border-b border-border/50"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary/30 pt-16 pb-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <img src={logo} alt="Logo" className="h-12 w-auto mb-6 opacity-80 mix-blend-multiply" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                Premium cosmetics curated for your natural beauty. Ethical, sustainable, and luxurious.
              </p>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-6 text-foreground">Shop</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary">All Products</Link></li>
                <li><Link href="/shop" className="hover:text-primary">Best Sellers</Link></li>
                <li><Link href="/shop" className="hover:text-primary">New Arrivals</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-6 text-foreground">Support</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">FAQ</a></li>
                <li><a href="#" className="hover:text-primary">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-primary">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-6 text-foreground">Newsletter</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Subscribe to receive updates, access to exclusive deals, and more.
              </p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-primary transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border/50 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Key Secure Foundation. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

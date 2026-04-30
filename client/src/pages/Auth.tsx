import { Link } from "wouter";
import { useState } from "react";
import logo from "@assets/logo_1766155049462.png";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: Image */}
      <div className="hidden lg:block relative bg-primary/20">
        <img 
          src="https://images.unsplash.com/photo-1571781535009-53695a51805b?auto=format&fit=crop&q=80&w=2000"
          alt="Cosmetics"
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
        />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white text-center max-w-lg">
            <h2 className="font-display text-5xl font-bold mb-6">Natural Beauty, <br/>Redefined.</h2>
            <p className="text-lg opacity-90">Join our community of beauty enthusiasts and discover products that love your skin back.</p>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <Link href="/" className="inline-block mb-6">
              <img src={logo} alt="Logo" className="h-12 w-auto mx-auto" />
            </Link>
            <h1 className="font-display text-3xl font-bold mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin ? "Enter your credentials to access your account" : "Sign up to start your beauty journey"}
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-primary focus:outline-none"
                  placeholder="Jane Doe"
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="jane@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <button className="w-full py-3 bg-foreground text-background rounded-xl font-bold text-lg hover:bg-primary transition-colors shadow-lg mt-4">
              {isLogin ? "Sign In" : "Sign Up"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-muted-foreground">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>{" "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-foreground hover:text-primary transition-colors"
            >
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

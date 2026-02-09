'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  User,
  Search,
  Menu,
  X,
  Heart,
  Gamepad2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/store/use-cart';
import { useAuth } from '@/store/use-auth';

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartItemsCount = useCart((state) => state.getTotalItems());
  const { isAuthenticated, user } = useAuth();

  const handleNavClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    const event = new CustomEvent('client-router:navigate', { detail: { route } });
    window.dispatchEvent(event);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/20 neon-border"
              >
                <Gamepad2 className="w-6 h-6 text-primary" />
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent">
                GameGear
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={(e) => handleNavClick(e, 'home')}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={(e) => handleNavClick(e, 'products')}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Products
              </button>
              <button
                onClick={(e) => handleNavClick(e, 'products')}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Categories
              </button>
              <button
                onClick={(e) => handleNavClick(e, 'products')}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Brands
              </button>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <motion.div
                animate={{ width: isSearchOpen ? 'auto' : 0, opacity: isSearchOpen ? 1 : 0 }}
                className="hidden md:block overflow-hidden"
              >
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-64 bg-card border-primary/30"
                />
              </motion.div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden md:flex"
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* Wishlist */}
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => handleNavClick(e, 'profile')}
              >
                <Heart className="w-5 h-5" />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={(e) => handleNavClick(e, 'cart')}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {cartItemsCount}
                  </span>
                )}
              </Button>

              {/* User Account */}
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => handleNavClick(e, 'profile')}
                >
                  <User className="w-5 h-5" />
                </Button>
              ) : (
                <Button
                  onClick={(e) => handleNavClick(e, 'auth')}
                  variant="default"
                  className="bg-primary hover:bg-primary/90 neon-glow"
                >
                  Sign In
                </Button>
              )}

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-border bg-card"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                <nav className="flex flex-col space-y-4">
                  <button
                    onClick={(e) => {
                      handleNavClick(e, 'home');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    Home
                  </button>
                  <button
                    onClick={(e) => {
                      handleNavClick(e, 'products');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    Products
                  </button>
                  <button
                    onClick={(e) => {
                      handleNavClick(e, 'products');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    Categories
                  </button>
                  <button
                    onClick={(e) => {
                      handleNavClick(e, 'products');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    Brands
                  </button>
                </nav>
                <div>
                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="bg-card border-primary/30"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

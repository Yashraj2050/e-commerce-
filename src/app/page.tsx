'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShoppingBag, Gamepad2, Headphones, Keyboard, Monitor, Mouse, Star } from 'lucide-react';
import { useClientRouter, Route } from '@/hooks/use-client-router';
import { useCart } from '@/store/use-cart';
import { useAuth } from '@/store/use-auth';
import { ProductListing } from '@/components/product-listing';
import { ProductDetails } from '@/components/product-details';
import { Cart } from '@/components/cart';
import { Checkout } from '@/components/checkout';
import { Auth } from '@/components/auth';
import { UserProfile } from '@/components/user-profile';
import { OrderSuccess } from '@/components/order-success';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useWishlist } from '@/store/use-wishlist';

// Mock data
const mockProducts = [
  {
    id: '1',
    name: 'Pro Gaming Keyboard RGB',
    slug: 'pro-gaming-keyboard-rgb',
    description: 'Mechanical gaming keyboard with customizable RGB backlighting, Cherry MX switches, and programmable macro keys. Built for competitive gaming with ultra-fast response times and durable construction.',
    price: 149.99,
    comparePrice: 199.99,
    images: '["keyboard.jpg"]',
    stock: 15,
    category: 'Keyboards',
    brand: 'GameGear Pro',
    rating: 4.8,
    reviewCount: 234,
    tags: '["rgb", "mechanical", "wireless", "gaming"]',
  },
  {
    id: '2',
    name: 'Wireless Gaming Mouse',
    slug: 'wireless-gaming-mouse',
    description: 'High-precision wireless gaming mouse with 16000 DPI sensor, customizable weights, and programmable buttons. Ergonomic design for extended gaming sessions.',
    price: 89.99,
    comparePrice: 119.99,
    images: '["mouse.jpg"]',
    stock: 23,
    category: 'Mice',
    brand: 'GameGear Pro',
    rating: 4.9,
    reviewCount: 456,
    tags: '["wireless", "gaming", "dpi", "ergonomic"]',
  },
  {
    id: '3',
    name: 'Pro Gaming Headset',
    slug: 'pro-gaming-headset',
    description: 'Premium gaming headset with 7.1 surround sound, noise-canceling microphone, and comfortable memory foam ear cushions. Immerse yourself in your games with crystal-clear audio.',
    price: 129.99,
    comparePrice: 159.99,
    images: '["headset.jpg"]',
    stock: 8,
    category: 'Headsets',
    brand: 'GameGear Pro',
    rating: 4.7,
    reviewCount: 189,
    tags: '["7.1", "wireless", "gaming", "noise-canceling"]',
  },
  {
    id: '4',
    name: '4K Gaming Monitor',
    slug: '4k-gaming-monitor',
    description: '27-inch 4K gaming monitor with 144Hz refresh rate, 1ms response time, and HDR support. Experience games in stunning detail with vibrant colors and smooth motion.',
    price: 499.99,
    comparePrice: 649.99,
    images: '["monitor.jpg"]',
    stock: 5,
    category: 'Monitors',
    brand: 'GameGear Ultra',
    rating: 4.9,
    reviewCount: 567,
    tags: '["4k", "144hz", "gaming", "hdr"]',
  },
  {
    id: '5',
    name: 'Gaming Controller Pro',
    slug: 'gaming-controller-pro',
    description: 'Professional-grade gaming controller with haptic feedback, adaptive triggers, and customizable button mapping. Compatible with PC and console.',
    price: 79.99,
    comparePrice: 99.99,
    images: '["controller.jpg"]',
    stock: 30,
    category: 'Controllers',
    brand: 'GameGear Pro',
    rating: 4.6,
    reviewCount: 345,
    tags: '["controller", "wireless", "gaming", "haptic"]',
  },
  {
    id: '6',
    name: 'Gaming Mousepad XL',
    slug: 'gaming-mousepad-xl',
    description: 'Extra-large gaming mousepad with smooth surface for precise tracking and anti-slip rubber base. Perfect for low DPI gamers who need maximum space.',
    price: 29.99,
    comparePrice: 39.99,
    images: '["mousepad.jpg"]',
    stock: 50,
    category: 'Accessories',
    brand: 'GameGear',
    rating: 4.5,
    reviewCount: 234,
    tags: '["mousepad", "gaming", "xl", "anti-slip"]',
  },
];

const featuredProducts = mockProducts.slice(0, 4);

const categories = [
  { id: '1', name: 'Keyboards', icon: Keyboard, slug: 'keyboards', productCount: 45 },
  { id: '2', name: 'Mice', icon: Mouse, slug: 'mice', productCount: 38 },
  { id: '3', name: 'Headsets', icon: Headphones, slug: 'headsets', productCount: 29 },
  { id: '4', name: 'Monitors', icon: Monitor, slug: 'monitors', productCount: 22 },
  { id: '5', name: 'Controllers', icon: Gamepad2, slug: 'controllers', productCount: 35 },
  { id: '6', name: 'Accessories', icon: ShoppingBag, slug: 'accessories', productCount: 67 },
];

const brands = [
  { name: 'GameGear Pro', logo: '/brands/gamegear.png' },
  { name: 'TurboTech', logo: '/brands/turbo.png' },
  { name: 'EliteGaming', logo: '/brands/elite.png' },
  { name: 'ProMax', logo: '/brands/promax.png' },
  { name: 'HyperGaming', logo: '/brands/hyper.png' },
];

export default function HomePage() {
  const { currentRoute, navigate, getParam } = useClientRouter();
  const cartItemsCount = useCart((state) => state.getTotalItems());
  const { isAuthenticated, user } = useAuth();
  const { clearCart } = useCart();

  // Listen for custom navigation events from Navigation component
  useEffect(() => {
    const handleNavigate = (e: CustomEvent<{ route: string }>) => {
      navigate(e.detail.route as Route);
    };

    window.addEventListener('client-router:navigate', handleNavigate as EventListener);
    return () => {
      window.removeEventListener('client-router:navigate', handleNavigate as EventListener);
    };
  }, [navigate]);

  const handleViewProduct = (productId: string) => {
    navigate('product-details', { productId });
  };

  const handleCartClick = () => {
    navigate('cart');
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      navigate('profile');
    } else {
      navigate('auth');
    }
  };

  const handleCheckout = () => {
    navigate('checkout');
  };

  const handleOrderSuccess = () => {
    navigate('home');
  };

  const handleAuthSuccess = () => {
    navigate('home');
  };

  // Render Home Page
  const renderHome = () => (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background/90 to-primary/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="relative z-10 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-purple-400 bg-clip-text text-transparent">
                Level Up Your
                <br />
                Gaming Experience
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
                Discover premium gaming accessories designed for serious gamers.
                From mechanical keyboards to high-performance mice, we've got
                everything you need to dominate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => navigate('products')}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 neon-glow text-lg px-8"
                >
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => navigate('products')}
                  size="lg"
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10 text-lg px-8"
                >
                  Browse Categories
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShoppingBag, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: Gamepad2, title: 'Premium Quality', desc: 'Top-tier gaming gear' },
              { icon: Star, title: '24/7 Support', desc: 'Expert assistance anytime' },
            ].map((feature, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }} className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/20 neon-border">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Featured Products
              </h2>
              <p className="text-muted-foreground">
                Handpicked gaming gear for ultimate performance
              </p>
            </div>
            <Button
              onClick={() => navigate('products')}
              variant="outline"
              className="border-primary/50 hover:bg-primary/10"
            >
              View All
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => {
              const parsedImages = JSON.parse(product.images);
              const comparePrice = product.comparePrice || product.price;
              const discount = Math.round(((comparePrice - product.price) / comparePrice) * 100);

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    onClick={() => handleViewProduct(product.id)}
                    className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50 bg-card cursor-pointer group"
                  >
                    <CardContent className="p-0">
                      <div className="relative aspect-square bg-gradient-to-br from-card to-muted flex items-center justify-center">
                        <ShoppingBag className="w-32 h-32 text-primary/20" />
                        {discount > 0 && (
                          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                            {discount}% OFF
                          </div>
                        )}
                        {product.stock < 10 && product.stock > 0 && (
                          <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                            Low Stock
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? 'fill-primary text-primary'
                                    : 'fill-none text-muted-foreground'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({product.reviewCount})
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-bold text-primary">
                              ${product.price}
                            </p>
                            {product.comparePrice && (
                              <p className="text-sm text-muted-foreground line-through">
                                ${product.comparePrice}
                              </p>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="bg-primary/20 hover:bg-primary/30 text-primary"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Browse Categories
            </h2>
            <p className="text-muted-foreground">
              Find exactly what you need
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    onClick={() => navigate('products', { category: category.name })}
                    className="hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 bg-card text-center cursor-pointer group"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {category.productCount} products
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Trusted Brands
            </h2>
            <p className="text-muted-foreground">
              Premium gaming gear from top manufacturers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {brands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center"
              >
                <Card className="w-full hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 bg-card">
                  <CardContent className="p-8">
                    <div className="text-2xl font-bold text-muted-foreground/50 text-center">
                      {brand.name}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-background border-y border-primary/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Ready to Level Up?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of gamers who trust GameGear for their gaming
              accessories and gear.
            </p>
            <Button
              onClick={() => navigate('products')}
              size="lg"
              className="bg-primary hover:bg-primary/90 neon-glow text-lg px-12"
            >
              Start Shopping
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );

  return (
    <AnimatePresence mode="wait">
      {currentRoute === 'home' && (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {renderHome()}
        </motion.div>
      )}

      {currentRoute === 'products' && (
        <motion.div
          key="products"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="container mx-auto px-4 py-8"
        >
          <ProductListing
            products={mockProducts}
            category={getParam('category')}
            onViewDetails={handleViewProduct}
          />
        </motion.div>
      )}

      {currentRoute === 'product-details' && (
        <motion.div
          key="product-details"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="container mx-auto px-4"
        >
          {(() => {
            const productId = getParam('productId');
            const product = mockProducts.find((p) => p.id === productId);
            if (product) {
              return <ProductDetails product={product} onBack={() => navigate('products')} />;
            }
            return <div>Product not found</div>;
          })()}
        </motion.div>
      )}

      {currentRoute === 'cart' && (
        <motion.div
          key="cart"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="container mx-auto px-4"
        >
          <Cart onCheckout={handleCheckout} />
        </motion.div>
      )}

      {currentRoute === 'checkout' && (
        <motion.div
          key="checkout"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="container mx-auto px-4"
        >
          <Checkout onBack={() => navigate('cart')} onOrderSuccess={handleOrderSuccess} />
        </motion.div>
      )}

      {currentRoute === 'auth' && (
        <motion.div
          key="auth"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <Auth onAuthSuccess={handleAuthSuccess} />
        </motion.div>
      )}

      {currentRoute === 'profile' && (
        <motion.div
          key="profile"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <UserProfile onLogout={() => navigate('home')} onNavigate={(route) => navigate(route as Route)} />
        </motion.div>
      )}

      {currentRoute === 'wishlist' && (
        <motion.div
          key="wishlist"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="container mx-auto px-4 py-8"
        >
          <UserProfile onLogout={() => navigate('home')} onNavigate={(route) => navigate(route as Route)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

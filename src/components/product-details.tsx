'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, Star, Minus, Plus, Package, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/store/use-cart';
import { useWishlist } from '@/store/use-wishlist';
import { useAuth } from '@/store/use-auth';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string;
  stock: number;
  category: string;
  brand?: string;
  rating: number;
  reviewCount: number;
  tags?: string;
}

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
}

export function ProductDetails({ product, onBack }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        productName: product.name,
        price: product.price,
        image: product.images,
        quantity: 1,
        stock: product.stock,
      });
    }
  };

  const handleWishlist = () => {
    if (!isAuthenticated) return;

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        productId: product.id,
        productName: product.name,
        price: product.price,
        image: product.images,
        stock: product.stock,
      });
    }
  };

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const maxQuantity = Math.min(quantity, product.stock);

  return (
    <div className="w-full py-8">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-gradient-to-br from-card to-muted rounded-lg overflow-hidden neon-border"
          >
            <ShoppingCart className="w-64 h-64 mx-auto text-primary/20" />
          </motion.div>

          {/* Thumbnail Navigation */}
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(i)}
                className={`aspect-square bg-gradient-to-br from-card to-muted rounded-lg border-2 transition-colors ${
                  selectedImage === i ? 'border-primary' : 'border-border hover:border-primary/50'
                }`}
              >
                <ShoppingCart className="w-12 h-12 mx-auto text-primary/30" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="flex items-center space-x-2">
            {discount > 0 && (
              <Badge className="bg-primary hover:bg-primary">
                {discount}% OFF
              </Badge>
            )}
            {product.stock < 10 && product.stock > 0 && (
              <Badge className="bg-orange-500 hover:bg-orange-600">
                Only {product.stock} left!
              </Badge>
            )}
            {product.stock === 0 && (
              <Badge className="bg-destructive hover:bg-destructive">
                Out of Stock
              </Badge>
            )}
            {product.stock > 0 && product.stock >= 10 && (
              <Badge className="bg-green-600 hover:bg-green-700">
                In Stock
              </Badge>
            )}
          </div>

          {/* Title */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
            <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
            {product.brand && (
              <p className="text-sm text-muted-foreground mt-2">by {product.brand}</p>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-primary text-primary'
                      : 'fill-none text-muted-foreground'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline space-x-4">
            <p className="text-4xl font-bold text-primary">${product.price}</p>
            {product.comparePrice && (
              <>
                <p className="text-xl text-muted-foreground line-through">
                  ${product.comparePrice}
                </p>
                <Badge variant="secondary">Save ${product.comparePrice - product.price}</Badge>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="bg-card border-primary/20">
              <CardContent className="p-4 text-center">
                <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders $50+</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-primary/20">
              <CardContent className="p-4 text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">1 Year Warranty</p>
                <p className="text-xs text-muted-foreground">Full coverage</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-primary/20">
              <CardContent className="p-4 text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Fast Delivery</p>
                <p className="text-xs text-muted-foreground">2-5 business days</p>
              </CardContent>
            </Card>
          </div>

          {/* Quantity & Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-4">
              <Label>Quantity:</Label>
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <Button
              className="flex-1 bg-primary hover:bg-primary/90 neon-glow"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={handleWishlist}
              className={isInWishlist(product.id) ? 'border-red-500 text-red-500' : ''}
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </Button>
          </div>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-2">
              {JSON.parse(product.tags).map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="capitalize">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Add Label component import
function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium">{children}</label>;
}

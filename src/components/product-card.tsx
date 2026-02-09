'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
  rating: number;
  reviewCount: number;
}

interface ProductCardProps {
  product: Product;
  index?: number;
  onViewDetails: (productId: string) => void;
}

export function ProductCard({ product, index = 0, onViewDetails }: ProductCardProps) {
  const { addItem } = useCart();
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      price: product.price,
      image: product.images,
      quantity: 1,
      stock: product.stock,
    });
  };

  const handleWishlist = () => {
    if (!isAuthenticated) {
      return;
    }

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50 bg-card group">
        <CardContent className="p-0">
          {/* Product Image */}
          <div
            className="relative aspect-square bg-gradient-to-br from-card to-muted flex items-center justify-center cursor-pointer"
            onClick={() => onViewDetails(product.id)}
          >
            <ShoppingBag className="w-32 h-32 text-primary/20" />

            {/* Badges */}
            {discount > 0 && (
              <Badge className="absolute top-3 left-3 bg-primary hover:bg-primary">
                {discount}% OFF
              </Badge>
            )}
            {product.stock < 10 && product.stock > 0 && (
              <Badge className="absolute top-3 right-3 bg-orange-500 hover:bg-orange-600">
                Low Stock
              </Badge>
            )}
            {product.stock === 0 && (
              <Badge className="absolute top-3 right-3 bg-destructive hover:bg-destructive">
                Out of Stock
              </Badge>
            )}

            {/* Wishlist Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`absolute top-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${
                isInWishlist(product.id) ? 'opacity-100 text-red-500' : 'text-muted-foreground'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleWishlist();
              }}
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </Button>

            {/* Quick Add to Cart */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 neon-glow"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart();
                }}
                disabled={product.stock === 0}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
            <h3
              className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer"
              onClick={() => onViewDetails(product.id)}
            >
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center mb-3">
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

            {/* Price */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-primary">${product.price}</p>
                {product.comparePrice && (
                  <p className="text-sm text-muted-foreground line-through">
                    ${product.comparePrice}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onViewDetails(product.id)}
                className="text-primary hover:text-primary/80"
              >
                <ShoppingBag className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

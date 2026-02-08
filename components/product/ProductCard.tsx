'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Rate, Tag, message } from 'antd';
import { ShoppingCartOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useRedux';
import { addToCart } from '@/store/cartSlice';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart(product));
    message.success('Added to cart!');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    message.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const discount = product.originalPrice 
    ? calculateDiscount(product.originalPrice, product.price) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Link href={`/product/${product.slug}`}>
        <div className="h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-primary-500 dark:hover:border-primary-400">
          {/* Image Container */}
          <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-100 dark:bg-gray-700">
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={product.images[imageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                onMouseEnter={() => product.images[1] && setImageIndex(1)}
                onMouseLeave={() => setImageIndex(0)}
              />
            </motion.div>
            
            {/* Badges */}
            {discount > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-3 right-3"
              >
                <div className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -{discount}%
                </div>
              </motion.div>
            )}
            
            {/* Wishlist Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className="absolute top-3 left-3 bg-white dark:bg-gray-800 p-2.5 rounded-full shadow-lg z-10"
            >
              {isWishlisted ? (
                <HeartFilled className="text-lg text-red-500" />
              ) : (
                <HeartOutlined className="text-lg text-gray-700 dark:text-gray-300" />
              )}
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-semibold line-clamp-2 min-h-[3rem] sm:min-h-[3.5rem] dark:text-white mb-2">
              {product.name}
            </h3>
            
            <div className="flex items-center gap-2 mb-3">
              <Rate disabled defaultValue={product.rating} allowHalf className="text-xs sm:text-sm" />
              <span className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">({product.reviewCount})</span>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400"
              >
                {formatPrice(product.price)}
              </motion.span>
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-xs sm:text-sm">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="primary"
                icon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                className="w-full rounded-xl font-medium"
                size="large"
              >
                Add to Cart
              </Button>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

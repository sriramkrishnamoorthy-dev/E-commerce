'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Rate, InputNumber, Tag, Breadcrumb } from 'antd';
import { ShoppingCartOutlined, HomeOutlined, HeartOutlined, ZoomInOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useRedux';
import { addToCart } from '@/store/cartSlice';
import { message } from 'antd';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const dispatch = useAppDispatch();

  const handleAddToCart = async () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsAdding(false);
    message.success(`Added ${quantity} item(s) to cart!`);
  };

  const discount = product.originalPrice 
    ? calculateDiscount(product.originalPrice, product.price) 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Breadcrumb className="mb-6">
          <Breadcrumb.Item>
            <Link href="/">
              <HomeOutlined />
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Link href={`/category/${product.categorySlug}`}>{product.category}</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>{product.name}</Breadcrumb.Item>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <motion.div
              className="relative h-[500px] rounded-lg overflow-hidden mb-4 bg-gray-100 dark:bg-gray-800 group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              {discount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4"
                >
                  <Tag color="red" className="text-lg font-semibold px-4 py-2">
                    -{discount}% OFF
                  </Tag>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-black/20 flex items-center justify-center"
              >
                <ZoomInOutlined className="text-white text-4xl" />
              </motion.div>
            </motion.div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative h-24 rounded overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-primary-600 dark:border-primary-400' : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <Image src={image} alt={`${product.name} ${index + 1}`} fill className="object-cover" />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold mb-2 dark:text-white">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <Rate disabled defaultValue={product.rating} allowHalf />
                <span className="text-gray-600 dark:text-gray-400">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="flex items-baseline gap-4"
            >
              <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-2xl text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </motion.div>

            <div>
              <h3 className="font-semibold mb-2 dark:text-white">Description</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold dark:text-white">Category:</span>
              <Link href={`/category/${product.categorySlug}`}>
                <Tag color="blue" className="cursor-pointer">{product.category}</Tag>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold dark:text-white">Stock:</span>
              <Tag color={product.stock > 10 ? 'green' : 'orange'}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </Tag>
            </div>

            <div className="border-t dark:border-gray-700 pt-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="font-semibold dark:text-white">Quantity:</span>
                <InputNumber
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(value) => setQuantity(value || 1)}
                  size="large"
                />
              </div>

              <div className="flex gap-3">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1"
                >
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    loading={isAdding}
                    className="w-full"
                  >
                    Add to Cart
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    size="large"
                    icon={<HeartOutlined />}
                    onClick={() => message.info('Added to wishlist!')}
                  />
                </motion.div>
              </div>
            </div>

            {product.tags && product.tags.length > 0 && (
              <div>
                <span className="font-semibold mb-2 block dark:text-white">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

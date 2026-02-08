'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  gradient: string;
}

const banners: Banner[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600',
    title: 'Summer Collection 2024',
    subtitle: 'Up to 50% off on selected items',
    ctaText: 'Shop Now',
    ctaLink: '/category/fashion',
    gradient: 'from-purple-600/80 via-pink-600/60 to-transparent',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600',
    title: 'Premium Audio',
    subtitle: 'Wireless headphones from $299',
    ctaText: 'Explore',
    ctaLink: '/category/electronics',
    gradient: 'from-blue-600/80 via-cyan-600/60 to-transparent',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1600',
    title: 'Natural Beauty',
    subtitle: 'Organic skincare essentials',
    ctaText: 'Discover',
    ctaLink: '/category/beauty',
    gradient: 'from-emerald-600/80 via-teal-600/60 to-transparent',
  },
];

export default function PromoBanner() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const next = () => setCurrent((prev) => (prev + 1) % banners.length);
  const prev = () => setCurrent((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <div
      className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden mb-12 sm:mb-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={banners[current].id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="absolute inset-0"
        >
          <Image
            src={banners[current].image}
            alt={banners[current].title}
            fill
            className="object-cover"
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${banners[current].gradient}`} />
          
          <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-white max-w-2xl"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-3 sm:mb-4 leading-tight"
              >
                {banners[current].title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-lg sm:text-xl lg:text-2xl mb-6 sm:mb-8 text-gray-100"
              >
                {banners[current].subtitle}
              </motion.p>
              <motion.a
                href={banners[current].ctaLink}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                {banners[current].ctaText}
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-2 sm:p-3 rounded-full transition-all z-10 border border-white/20"
        aria-label="Previous banner"
      >
        <LeftOutlined className="text-lg sm:text-xl" />
      </button>

      <button
        onClick={next}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-2 sm:p-3 rounded-full transition-all z-10 border border-white/20"
        aria-label="Next banner"
      >
        <RightOutlined className="text-lg sm:text-xl" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all ${
              index === current ? 'w-6 sm:w-8 bg-white' : 'w-1.5 sm:w-2 bg-white/50'
            }`}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

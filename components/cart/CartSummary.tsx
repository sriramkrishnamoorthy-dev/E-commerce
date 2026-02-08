'use client';

import { useState } from 'react';
import { Card, Button, Divider } from 'antd';
import { formatPrice } from '@/utils/helpers';
import { useCart } from '@/hooks/useCart';

export default function CartSummary() {
  const { subtotal, tax, total, itemCount } = useCart();

  const handleCheckout = () => {
    window.location.href = '/checkout';
  };

  return (
    <Card title="Order Summary" className="sticky top-20">
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal ({itemCount} items)</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tax (10%)</span>
          <span className="font-semibold">{formatPrice(tax)}</span>
        </div>
        <Divider className="my-3" />
        <div className="flex justify-between text-lg">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-primary-600">{formatPrice(total)}</span>
        </div>
        <Button
          type="primary"
          size="large"
          className="w-full mt-4"
          onClick={handleCheckout}
          disabled={itemCount === 0}
        >
          Proceed to Checkout
        </Button>
      </div>
    </Card>
  );
}

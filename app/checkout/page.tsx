'use client';

import { useState } from 'react';
import { Card, Form, Input, Button, Select, Divider, message } from 'antd';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useRedux';
import { clearCart } from '@/store/cartSlice';

export default function CheckoutPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { items, subtotal, tax, total } = useCart();
  const dispatch = useAppDispatch();

  const handleSubmit = async (values: any) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    message.success('Order placed successfully!');
    dispatch(clearCart());
    setLoading(false);
    window.location.href = '/';
  };

  if (items.length === 0) {
    if (typeof window !== 'undefined') {
      window.location.href = '/cart';
    }
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card title="Shipping Information">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              autoComplete="off"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label="First Name"
                  name="firstName"
                  rules={[{ required: true, message: 'Please enter your first name' }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  label="Last Name"
                  name="lastName"
                  rules={[{ required: true, message: 'Please enter your last name' }]}
                >
                  <Input size="large" />
                </Form.Item>
              </div>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' },
                ]}
              >
                <Input size="large" />
              </Form.Item>

              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: 'Please enter your phone number' }]}
              >
                <Input size="large" />
              </Form.Item>

              <Form.Item
                label="Address"
                name="address"
                rules={[{ required: true, message: 'Please enter your address' }]}
              >
                <Input.TextArea rows={3} size="large" />
              </Form.Item>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Form.Item
                  label="City"
                  name="city"
                  rules={[{ required: true, message: 'Required' }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  label="State"
                  name="state"
                  rules={[{ required: true, message: 'Required' }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  label="ZIP Code"
                  name="zip"
                  rules={[{ required: true, message: 'Required' }]}
                >
                  <Input size="large" />
                </Form.Item>
              </div>

              <Divider />

              <h3 className="text-xl font-semibold mb-4">Payment Information</h3>

              <Form.Item
                label="Card Number"
                name="cardNumber"
                rules={[{ required: true, message: 'Please enter card number' }]}
              >
                <Input size="large" placeholder="1234 5678 9012 3456" />
              </Form.Item>

              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  label="Expiry Date"
                  name="expiry"
                  rules={[{ required: true, message: 'Required' }]}
                >
                  <Input size="large" placeholder="MM/YY" />
                </Form.Item>

                <Form.Item
                  label="CVV"
                  name="cvv"
                  rules={[{ required: true, message: 'Required' }]}
                >
                  <Input size="large" placeholder="123" />
                </Form.Item>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="w-full mt-4"
              >
                Place Order
              </Button>
            </Form>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card title="Order Summary">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
              <Divider className="my-3" />
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">{formatPrice(tax)}</span>
              </div>
              <Divider className="my-3" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary-600">{formatPrice(total)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { Button, InputNumber } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useRedux';
import { removeFromCart, updateQuantity } from '@/store/cartSlice';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();

  const handleQuantityChange = (value: number | null) => {
    if (value) {
      dispatch(updateQuantity({ productId: item.product.id, quantity: value }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.product.id));
  };

  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg border hover:shadow-md transition-shadow">
      <div className="relative w-24 h-24 flex-shrink-0">
        <Image
          src={item.product.images[0]}
          alt={item.product.name}
          fill
          className="object-cover rounded"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-lg">{item.product.name}</h3>
          <p className="text-gray-500 text-sm">{item.product.category}</p>
        </div>
        <div className="flex items-center gap-4">
          <InputNumber
            min={1}
            max={item.product.stock}
            value={item.quantity}
            onChange={handleQuantityChange}
            className="w-24"
          />
          <span className="text-lg font-semibold text-primary-600">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>

      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        onClick={handleRemove}
        className="self-start"
      />
    </div>
  );
}

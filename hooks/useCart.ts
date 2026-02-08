import { useMemo } from 'react';
import { useAppSelector } from './useRedux';

export const useCart = () => {
  const items = useAppSelector(state => state.cart.items);

  const { subtotal, tax, total, itemCount } = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, tax, total, itemCount };
  }, [items]);

  return { items, subtotal, tax, total, itemCount };
};

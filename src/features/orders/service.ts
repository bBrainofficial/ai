import { supabase } from '../../services/supabase';
import { useToastStore } from '../../hooks/useToastStore';
import { useCartStore } from '../cart/store';
import type { OrderStatus } from '../../types/domain';

export const checkout = async (userId: string): Promise<string> => {
  const cart = useCartStore.getState();
  const total = cart.total();

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({ user_id: userId, total_amount: total, status: 'pending' })
    .select('id')
    .single();

  if (orderError || !order) {
    throw orderError;
  }

  const items = cart.items.map((item) => ({
    order_id: order.id,
    product_id: item.productId,
    quantity: item.quantity,
    unit_price: item.price
  }));

  const { error: itemError } = await supabase.from('order_items').insert(items);

  if (itemError) {
    throw itemError;
  }

  cart.clear();
  return order.id;
};

export const subscribeToOrderUpdates = (userId: string): (() => void) => {
  const channel = supabase
    .channel('orders-realtime')
    .on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'orders', filter: `user_id=eq.${userId}` },
      (payload) => {
        const status = payload.new.status as OrderStatus;
        useToastStore.getState().push(`Order status updated: ${status}`);
      }
    )
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` },
      (payload) => {
        const message = String(payload.new.message ?? 'New notification');
        useToastStore.getState().push(message);
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
};

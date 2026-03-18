import {Order} from './types';

export const loadOrdersFromLocalStorage = () => {
  try {
    const orders = localStorage.getItem('orders');
    if (!orders) {
      return [];
    }
    const parsedOrders = JSON.parse(orders) as Order[];
    return parsedOrders;
  } catch (error) {
    return [];
  }
};

export const saveOrdersToLocalStorage = (orders: Order[]) => {
  const parsedOrders = JSON.stringify(orders);
  localStorage.setItem('orders', parsedOrders);
};

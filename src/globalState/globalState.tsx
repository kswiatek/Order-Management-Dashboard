import {createContext, useContext, useState, useEffect} from 'react';

import {Order} from './types';
import {loadOrdersFromLocalStorage, saveOrdersToLocalStorage} from './utils';

const Context = createContext<Order[]>([]);

const OrdersContext: React.FC = ({children}) => {
  const [orders, setOrders] = useState(loadOrdersFromLocalStorage());

  useEffect(() => {
    saveOrdersToLocalStorage(orders);
  }, [orders]);

  const saveOrder = (order: Order) => {
    setOrders((prevOrders) => {
      const newOrders = [
        ...prevOrders.filter((item) => item.id !== order.id),
        order,
      ];
      return newOrders;
    });
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prevOrders) =>
      prevOrders.filter((order) => order.id !== orderId),
    );
  };

  return (
    <>
      <Context.Provider value={{orders, saveOrder, deleteOrder}}>
        {children}
      </Context.Provider>
    </>
  );
};

export const useOrders = () => useContext<Order[]>(Context);

export default OrdersContext;

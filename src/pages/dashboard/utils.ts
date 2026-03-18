import {Order} from '../../globalState/types';

export const getUniqueCountriesServed = (orders: Order[]) => {
  const countries = orders.map((order) => order.destinationCountry);
  return new Set(countries).size;
};

export const getTotalOrdersPrice = (orders) =>
  orders.reduce((sum, order) => sum + order.price, 0);

import {useState} from 'react';

import OrderManageModal from '../../components/orderManageModal/OrderManageModal';
import {noOrdersText} from '../../consts';
import {useOrders} from '../../globalState/globalState';
import {Order} from '../../globalState/types';
import './OrderOverview.css';

/**
 * A view where all shipping orders can be easily viewed in a list or table. From this page:
 * ○ A user can Create a new order.
 * ○ A user can Update an existing order.
 * ○ A user can Delete an existing order.
 */
const OrderOverview = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const {orders, deleteOrder} = useOrders();

  const openAddOrderModal = () => {
    if (selectedOrder !== null) {
      setSelectedOrder(null);
    }
    setIsModalOpen(true);
  };

  const openUpdateOrderModal = (order: Order) => {
    if (!selectedOrder || selectedOrder.id !== order.id) {
      setSelectedOrder(order);
    }
    setIsModalOpen(true);
  };

  return (
    <section className="overview-container">
      <h2>Order overview</h2>
      {orders.length ? (
        <table border={2} className="table">
          <thead>
            <tr>
              <th>Destination country</th>
              <th>Shipping date</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              return (
                <tr>
                  <td>{order.destinationCountry}</td>
                  <td>{order.shippingDate}</td>
                  <td>{order.price}</td>
                  <td width="100" className="buttons-cell">
                    <button onClick={() => openUpdateOrderModal(order)}>
                      Edit
                    </button>
                    <button onClick={() => deleteOrder(order.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <p>{noOrdersText}</p>
      )}
      <div className="buttons-container">
        <button className="button" onClick={openAddOrderModal}>
          Add order
        </button>
      </div>
      {isModalOpen && (
        <OrderManageModal
          order={selectedOrder}
          close={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
};

export default OrderOverview;

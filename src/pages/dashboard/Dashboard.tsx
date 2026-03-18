import {noOrdersText} from '../../consts';
import {useOrders} from '../../globalState/globalState';
import './Dashboard.css';
import {getTotalOrdersPrice, getUniqueCountriesServed} from './utils';

/**
 * A summary view that displays:
 * ○ Total number of orders.
 * ○ Total price of all orders combined.
 * ○ Number of unique countries served.
 */
const Dashboard = () => {
  const {orders} = useOrders();

  return (
    <section className="dashboard-container">
      <h2>Dashboard</h2>
      {orders.length ? (
        <div className="orders-container">
          <div className="order-info">
            <div>Total number of orders: </div>
            <div>{orders.length}</div>
          </div>
          <div className="order-info">
            <div>Total price of all orders combined: </div>
            <div>{getTotalOrdersPrice(orders).toLocaleString()}</div>
          </div>
          <div className="order-info">
            <div>Number of unique countries served: </div>
            <div>{getUniqueCountriesServed(orders)}</div>
          </div>
        </div>
      ) : (
        <p>{noOrdersText}</p>
      )}
    </section>
  );
};

export default Dashboard;

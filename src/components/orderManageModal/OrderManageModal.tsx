import {useState} from 'react';
import {v4 as uuid} from 'uuid';

import {Order} from '../../globalState/types';
import {useOrders} from '../../globalState/globalState';
import './OrderManageModal.css';

interface Props {
  order: Order | null;
  close: () => void;
}

const OrderManageModal: React.FC<Props> = ({order, close}) => {
  const {saveOrder} = useOrders();

  const [destinationCountry, setDestinationCountry] = useState(
    order?.destinationCountry || null,
  );
  const [shippingDate, setShippingDate] = useState(order?.shippingDate || null);
  const [price, setPrice] = useState(order?.price || '');

  const submitHandler = (event) => {
    event.preventDefault();
    saveOrder({
      id: order?.id || uuid(),
      destinationCountry,
      shippingDate,
      price,
    });
    close();
  };

  return (
    <div className="overlay">
      <div className="modal-container">
        <form className="modal" onSubmit={submitHandler}>
          <div className="input-box">
            <label htmlFor="destinationCountry">Destination country</label>
            <input
              id="destinationCountry"
              value={destinationCountry}
              onChange={(event) => setDestinationCountry(event.target.value)}
              required
            />
          </div>
          <div className="input-box">
            <label htmlFor="shippingDate">Shipping date</label>
            <input
              id="shippingDate"
              type="date"
              value={shippingDate}
              onChange={(event) => setShippingDate(event.target.value)}
              required
            />
          </div>
          <div className="input-box">
            <label htmlFor="price">Price</label>
            <input
              id="price"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              value={price}
              onChange={(event) => {
                if (/^\d*$/.test(event.target.value)) {
                  setPrice(Number(event.target.value));
                }
              }}
              required
            />
          </div>

          <div className="buttons">
            <button type="submit">Save</button>
            <button onClick={close}>Close</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderManageModal;

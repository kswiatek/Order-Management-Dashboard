import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';

import './globalStyles.css';
import OrdersContext from './globalState/globalState';
import RoutesTree from './routes';
import Header from './components/header/Header';

function App() {
  return (
    <BrowserRouter>
      <OrdersContext>
        <Header />
        <RoutesTree />
      </OrdersContext>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);

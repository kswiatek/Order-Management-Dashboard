import {Routes, Route} from 'react-router-dom';

import Dashboard from './pages/dashboard/Dashboard';
import OrderOverview from './pages/orderOverview/OrderOverview';

const RoutesTree = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/order-overview" element={<OrderOverview />} />
    </Routes>
  );
};

export default RoutesTree;

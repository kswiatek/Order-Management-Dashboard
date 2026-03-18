import {Link, useLocation} from 'react-router-dom';

import {getLinkData} from './utils';
import './Header.css';

const Header = () => {
  const {pathname} = useLocation();
  const {link, text} = getLinkData(pathname);

  return (
    <header className="header">
      <h1>Order Management Dashboard</h1>
      <Link className="link-button" to={link}>{`Go to ${text}`}</Link>
    </header>
  );
};

export default Header;

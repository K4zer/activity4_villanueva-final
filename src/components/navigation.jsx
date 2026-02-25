import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/price-checker">Price Checker</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;
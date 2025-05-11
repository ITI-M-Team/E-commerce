// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const count = useSelector(state =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav style={{ textAlign: 'center', margin: '20px 0' }}>
      <Link to='/' style={{ marginRight: '20px' }}>Home</Link>
      <Link to='/cart'>
        Cart 🛒 ({count})
      </Link>
    </nav>
  );
}

export default Navbar;

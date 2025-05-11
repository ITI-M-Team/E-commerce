// src/pages/Cart.jsx
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';

function Cart() {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  if (items.length === 0) return <h2>Your cart is empty 🛒</h2>;

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      {items.map(item => (
        <div key={item.id} style={{
          border: '1px solid #ccc', margin: '10px', padding: '10px',
          display: 'flex', alignItems: 'center', gap: '20px'
        }}>
          <img src={item.thumbnail} width="100" />
          <div>
            <h4>{item.title}</h4>
            <p>Unit Price: ${item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <p><strong>Total: ${item.price * item.quantity}</strong></p>
            <div>
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
              <button onClick={() => dispatch(increaseQuantity(item.id))} style={{ marginLeft: '5px' }}>+</button>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{ marginLeft: '10px', color: 'crimson' }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;

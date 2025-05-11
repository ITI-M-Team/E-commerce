import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice'; // تأكد من المسار الصحيح

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=10&skip=${page * 10}`)
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, [page]);

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Products</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {products.map(product => (
          <div
            key={product.id}
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              width: '220px',
              textAlign: 'center',
              borderRadius: '10px',
              boxShadow: '0 0 10px rgba(0,0,0,0.1)'
            }}
          >
            <Link to={`/product/${product.id}`}>
              <img src={product.thumbnail} alt={product.title} width="100%" style={{ borderRadius: '8px' }} />
              <h4>{product.title}</h4>
            </Link>
            <p>Price: ${product.price}</p>
            <p style={{ color: product.stock === 0 ? 'red' : 'green' }}>
              {product.stock === 0 ? "Out of stock" : "In stock"}
            </p>
            <button
              onClick={() => dispatch(addToCart(product))}
              style={{ marginTop: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <button onClick={() => setPage(p => Math.max(0, p - 1))}>Previous</button>
        <button onClick={() => setPage(p => p + 1)} style={{ marginLeft: '10px' }}>Next</button>
      </div>
    </div>
  );
}

export default ProductsList;

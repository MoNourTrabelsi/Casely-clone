import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import './Products.css';

const Products = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="products-page">
      <h1>Shop Phone Cases</h1>
      <div className="products-grid">
        {items.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image_url} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="case-type">{product.case_type}</p>
            <p className="price">${product.price}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              className="btn-add-cart"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
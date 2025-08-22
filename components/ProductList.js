import React from 'react';
import ProductCard from './ProductCard';

/*
 * Displays a list of products using a CSS flexbox layout.  Each
 * product is rendered with the `ProductCard` component.  A missing or
 * empty product array renders nothing.
 */
export default function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p>No products available.</p>;
  }
  return (
    <div className="flex flex-wrap">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

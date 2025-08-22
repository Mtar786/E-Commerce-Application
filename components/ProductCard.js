import React from 'react';
import Link from 'next/link';

/*
 * Renders a single product card showing the product image, name and
 * price.  The card includes a link to the product detail page.  The
 * width is constrained to create a responsive grid layout.
 */
export default function ProductCard({ product }) {
  return (
    <div className="card" style={{ width: '250px', margin: '0.5rem' }}>
      <img
        src={product.imageUrl || '/placeholder_light_gray_block.png'}
        alt={product.name}
        style={{ width: '100%', height: '150px', objectFit: 'cover' }}
      />
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <Link href={`/products/${product._id}`}>View Details</Link>
    </div>
  );
}

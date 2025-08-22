import React from 'react';
import Layout from '../../components/Layout';
import { useCart } from '../../components/CartContext';
import dbConnect from '../../lib/db';
import Product from '../../models/Product';

/*
 * Product detail page.  Displays detailed information for a single
 * product and provides a button to add the item to the cart.  Data
 * fetching happens on the server via `getServerSideProps` so the
 * product is pre‑rendered on the server and passed to the component
 * as a prop.
 */
export default function ProductPage({ product }) {
  const { addItem } = useCart();

  if (!product) {
    return (
      <Layout>
        <p>Product not found.</p>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    // Convert _id to string; some other fields may also need conversion
    addItem(product);
  };

  return (
    <Layout>
      <h1>{product.name}</h1>
      <img
        src={product.imageUrl || '/placeholder_light_gray_block.png'}
        alt={product.name}
        style={{ width: '100%', maxWidth: '400px', height: 'auto' }}
      />
      <p>{product.description}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  try {
    await dbConnect();
    const product = await Product.findById(params.id).lean();
    if (!product) {
      return { props: { product: null } };
    }
    product._id = product._id.toString();
    return { props: { product: JSON.parse(JSON.stringify(product)) } };
  } catch (error) {
    console.error('Error fetching product:', error);
    return { props: { product: null } };
  }
}

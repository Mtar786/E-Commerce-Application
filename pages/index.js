import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import ProductList from '../components/ProductList';

/*
 * Home page.  Fetches the list of products from the API route and
 * displays them using the `ProductList` component.  Shows a loading
 * indicator while the data is being fetched.
 */
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <Layout>
      <h1>All Products</h1>
      {loading ? <p>Loading products…</p> : <ProductList products={products} />}
    </Layout>
  );
}

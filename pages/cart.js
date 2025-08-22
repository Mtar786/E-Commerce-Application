import React from 'react';
import Layout from '../components/Layout';
import { useCart } from '../components/CartContext';

/*
 * Cart page.  Displays items currently in the cart along with their
 * quantities and subtotals.  Provides buttons to remove items or
 * clear the cart entirely.  If the cart is empty a friendly message
 * is shown instead of the list.
 */
export default function CartPage() {
  const { cart, removeItem, clearCart } = useCart();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <Layout>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item._id}
              style={{ borderBottom: '1px solid #eaeaea', padding: '0.5rem 0' }}
            >
              <h3>{item.name}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
              <button onClick={() => removeItem(item._id)}>Remove</button>
            </div>
          ))}
          <h2>Total: ${total.toFixed(2)}</h2>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </Layout>
  );
}

import React from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';

/*
 * A simple layout component that displays a navigation bar and wraps
 * child content.  The navigation bar shows links to the home page and
 * the cart page along with the current item count.
 */
export default function Layout({ children }) {
  const { cart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <header>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/cart">Cart ({itemCount})</Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}

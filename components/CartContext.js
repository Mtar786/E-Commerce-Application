import React, { createContext, useContext, useReducer, useEffect } from 'react';

/*
 * Defines a context for shopping cart state.  The cart is stored as an
 * array of items, each with a `_id`, `name`, `price`, `imageUrl` and
 * `quantity`.  Items are persisted to localStorage so that the cart
 * persists across page reloads on the client.  The context exposes
 * functions to add and remove items, as well as clear the cart.
 */

const CartContext = createContext();

const initialState = {
  items: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const product = action.product;
      const existingIndex = state.items.findIndex((item) => item._id === product._id);
      if (existingIndex !== -1) {
        const newItems = state.items.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { ...state, items: newItems };
      } else {
        return { ...state, items: [...state.items, { ...product, quantity: 1 }] };
      }
    }
    case 'REMOVE_ITEM': {
      const id = action.id;
      const newItems = state.items.filter((item) => item._id !== id);
      return { ...state, items: newItems };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  // Initialize state from localStorage when available (client only)
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : initial;
    }
    return initial;
  });

  // Persist cart to localStorage on changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('cart', JSON.stringify(state));
    }
  }, [state]);

  const addItem = (product) => dispatch({ type: 'ADD_ITEM', product });
  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', id });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ cart: state.items, addItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

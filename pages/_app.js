import '../styles/globals.css';
import { CartProvider } from '../components/CartContext';

/*
 * The custom App component wraps every page.  Here we include global
 * styles and wrap the application with the `CartProvider` so that
 * shopping cart state is available on any page.
 */
function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <Component {...pageProps} />
    </CartProvider>
  );
}

export default MyApp;

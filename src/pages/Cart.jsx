import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, total, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  if (!cartItems.length) {
    return (
      <section className="cart-page">
        <p className="eyebrow">YOUR BAG</p>
        <h1>Your cart is waiting.</h1>
        <div className="empty-cart">
          <div className="empty-icon">♡</div>
          <h2>Nothing here just yet</h2>
          <p>When you find something you love, it will appear here.</p>
          <Link to="/" className="button button-dark">Continue shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <p className="eyebrow">YOUR BAG</p>
      <h1>Shopping cart</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info">
                <p className="product-category">{item.category}</p>
                <h3>{item.title}</h3>
                <strong>${item.price.toFixed(2)}</strong>
                <button className="remove-link" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
              <div className="quantity-control">
                <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">−</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Items</span><span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>Free</span></div>
          <div className="summary-row total-row"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
          <button className="button button-dark checkout-button" onClick={() => alert('This demo project does not process real payments.')}>Continue to checkout</button>
          <Link to="/" className="continue-link">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}

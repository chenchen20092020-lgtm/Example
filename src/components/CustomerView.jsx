import { useState } from 'react'
import './CustomerView.css'

function CustomerView({ menu, onSubmit }) {
  const [cart, setCart] = useState([])
  const [pickupName, setPickupName] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id)
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev
        .map(c => c.id === id ? { ...c, qty: c.qty + delta } : c)
        .filter(c => c.qty > 0)
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const handleSubmit = () => {
    if (cart.length === 0 || !pickupName.trim()) return
    const orderId = onSubmit(cart, pickupName.trim())
    setConfirmation(orderId)
    setCart([])
    setPickupName('')
  }

  if (confirmation) {
    return (
      <div className="customer-confirmation">
        <div className="confirmation-card">
          <span className="confirmation-emoji">🔔</span>
          <span className="confirmation-eyebrow">Order received</span>
          <h2>Order #{confirmation}</h2>
          <p>We&rsquo;re on it. Pay at the counter when your name is called.</p>
          <button className="btn-primary" onClick={() => setConfirmation(null)}>
            Place Another Order
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="customer-view">
      <section className="hero">
        <h2 className="hero-title">Smoked low. Served fast.</h2>
        <p className="hero-sub">
          Order ahead, skip the line — pay at the counter when you pick up.
        </p>
        <div className="hero-badges">
          <span>🔥 Real pit BBQ</span>
          <span>🥤 Hand-spun shakes</span>
          <span>⏱️ Ready in ~15 min</span>
        </div>
      </section>

      <section className="menu-section" aria-label="Menu">
        <div className="section-head">
          <h2 className="section-title">The Menu</h2>
          <span className="section-hint">Tap an item to add it</span>
        </div>
        <div className="menu-grid">
          {menu.map(item => (
            <button key={item.id} className="menu-card" onClick={() => addToCart(item)}>
              <span className="menu-emoji" aria-hidden="true">{item.emoji}</span>
              <div className="menu-info">
                <span className="menu-name">{item.name}</span>
                <span className="menu-desc">{item.desc}</span>
              </div>
              <div className="menu-side">
                <span className="menu-price">NT${item.price}</span>
                <span className="menu-add" aria-hidden="true">+ Add</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="cart-section" aria-label="Your order">
        <div className="section-head">
          <h2 className="section-title">Your Order</h2>
          {itemCount > 0 && (
            <span className="cart-count">{itemCount} item{itemCount > 1 ? 's' : ''}</span>
          )}
        </div>
        {cart.length === 0 ? (
          <p className="cart-empty">Your tray is empty — tap menu items to add them</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(item => (
                <li key={item.id} className="cart-item">
                  <span className="cart-item-name">{item.emoji} {item.name}</span>
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >−</button>
                    <span className="qty-display">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Add one ${item.name}`}
                    >+</button>
                    <span className="cart-item-subtotal">NT${item.price * item.qty}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <span>Total</span>
              <span className="cart-total-amount">NT${total}</span>
            </div>
          </>
        )}

        <div className="cart-checkout">
          <label className="pickup-label" htmlFor="pickup-name">Pickup name</label>
          <input
            id="pickup-name"
            type="text"
            placeholder="e.g. Daniel"
            value={pickupName}
            onChange={e => setPickupName(e.target.value)}
            className="pickup-input"
          />
          <button
            className="btn-primary btn-submit"
            onClick={handleSubmit}
            disabled={cart.length === 0 || !pickupName.trim()}
          >
            {cart.length === 0 ? 'Submit Order' : `Submit Order · NT$${total}`}
          </button>
          <span className="checkout-note">💵 Pay in store — no card needed</span>
        </div>
      </section>
    </div>
  )
}

export default CustomerView

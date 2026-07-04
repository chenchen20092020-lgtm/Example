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

  const handleSubmit = () => {
    if (cart.length === 0 || !pickupName.trim()) return
    const orderId = onSubmit(cart, pickupName.trim())
    setConfirmation(orderId)
    setCart([])
    setPickupName('')
  }

  const dismissConfirmation = () => setConfirmation(null)

  if (confirmation) {
    return (
      <div className="customer-confirmation">
        <div className="confirmation-card">
          <span className="confirmation-emoji">✅</span>
          <h2>Order #{confirmation} submitted</h2>
          <p>Pay at counter when ready</p>
          <button className="btn-primary" onClick={dismissConfirmation}>
            Place Another Order
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="customer-view">
      <section className="menu-section">
        <h2 className="section-title">Menu</h2>
        <div className="menu-grid">
          {menu.map(item => (
            <button key={item.id} className="menu-card" onClick={() => addToCart(item)}>
              <span className="menu-emoji">{item.emoji}</span>
              <div className="menu-info">
                <span className="menu-name">{item.name}</span>
                <span className="menu-desc">{item.desc}</span>
                <span className="menu-price">NT${item.price}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="cart-section">
        <h2 className="section-title">Your Order</h2>
        {cart.length === 0 ? (
          <p className="cart-empty">Tap menu items to add them here</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(item => (
                <li key={item.id} className="cart-item">
                  <span className="cart-item-name">{item.emoji} {item.name}</span>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-display">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                    <span className="cart-item-subtotal">NT${item.price * item.qty}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-total">Total: NT${total}</div>
          </>
        )}

        <div className="cart-checkout">
          <input
            type="text"
            placeholder="Pickup name"
            value={pickupName}
            onChange={e => setPickupName(e.target.value)}
            className="pickup-input"
          />
          <button
            className="btn-primary btn-submit"
            onClick={handleSubmit}
            disabled={cart.length === 0 || !pickupName.trim()}
          >
            Submit Order
          </button>
        </div>
      </section>
    </div>
  )
}

export default CustomerView

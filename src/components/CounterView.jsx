import { useRef } from 'react'
import './CounterView.css'

const STATUS_FLOW = {
  received: { label: '待處理', next: 'preparing', nextLabel: '開始準備' },
  preparing: { label: '準備中', next: 'done', nextLabel: '標記完成' },
  done: { label: '完成', next: null, nextLabel: null },
}

function CounterView({ orders, onUpdateStatus }) {
  const printRef = useRef(null)

  const counts = {
    received: orders.filter(o => o.status === 'received').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    done: orders.filter(o => o.status === 'done').length,
  }

  const handlePrint = (order) => {
    const el = printRef.current
    if (!el) return
    el.innerHTML = `
      <h2 style="text-align:center;margin-bottom:0.5rem;">Ed's Diner</h2>
      <p style="text-align:center;font-size:0.8em;letter-spacing:0.2em;">REAL PIT BBQ · EST. 1987</p>
      <hr/>
      <p><strong>Order #${order.id}</strong></p>
      <p>Name: ${order.pickupName}</p>
      <p>Time: ${order.timestamp}</p>
      <hr/>
      <ul style="list-style:none;padding:0;">
        ${order.items.map(i => `<li>${i.emoji} ${i.name} x${i.qty} — NT$${i.price * i.qty}</li>`).join('')}
      </ul>
      <hr/>
      <p style="font-size:1.2em;"><strong>Total: NT$${order.total}</strong></p>
      <hr/>
      <p style="text-align:center;font-size:0.85em;color:#666;">Thank you! Pay at counter.</p>
    `
    window.print()
  }

  return (
    <div className="counter-view">
      <div className="counter-head">
        <h2 className="counter-title">Order Queue</h2>
        <div className="counter-stats">
          <span className="stat stat-received">待處理 <strong>{counts.received}</strong></span>
          <span className="stat stat-preparing">準備中 <strong>{counts.preparing}</strong></span>
          <span className="stat stat-done">完成 <strong>{counts.done}</strong></span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="counter-empty">
          <span className="counter-empty-emoji">🧾</span>
          <p>No orders yet — waiting for customers</p>
        </div>
      ) : (
        <div className="order-grid">
          {orders.map(order => {
            const status = STATUS_FLOW[order.status]
            return (
              <article key={order.id} className={`order-card status-${order.status}`}>
                <div className="order-header">
                  <span className="order-number">#{order.id}</span>
                  <span className={`status-badge badge-${order.status}`}>
                    <span className="status-dot" aria-hidden="true" />
                    {status.label}
                  </span>
                </div>
                <div className="order-meta">
                  <span className="order-name">{order.pickupName}</span>
                  <span className="order-time">{order.timestamp}</span>
                </div>
                <ul className="order-items">
                  {order.items.map(item => (
                    <li key={item.id}>
                      <span>{item.emoji} {item.name} ×{item.qty}</span>
                      <span className="item-subtotal">NT${item.price * item.qty}</span>
                    </li>
                  ))}
                </ul>
                <div className="order-total">
                  <span>Total</span>
                  <span className="order-total-amount">NT${order.total}</span>
                </div>
                <div className="order-actions">
                  {status.next && (
                    <button
                      className="btn-status"
                      onClick={() => onUpdateStatus(order.id, status.next)}
                    >
                      {status.nextLabel}
                    </button>
                  )}
                  <button className="btn-print" onClick={() => handlePrint(order)}>
                    🖨️ Print
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
      <div className="print-receipt" ref={printRef} />
    </div>
  )
}

export default CounterView

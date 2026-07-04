import { useState, useCallback } from 'react'
import CustomerView from './components/CustomerView'
import CounterView from './components/CounterView'
import './App.css'

const MENU = [
  { id: 1, name: 'Classic Smash Burger', price: 180, emoji: '🍔', desc: 'Double patty, American cheese, secret sauce' },
  { id: 2, name: 'BBQ Pulled Pork', price: 200, emoji: '🐷', desc: 'Slow-smoked 12hr, tangy slaw on brioche' },
  { id: 3, name: 'Crispy Chicken Sandwich', price: 160, emoji: '🍗', desc: 'Buttermilk fried, pickles, spicy mayo' },
  { id: 4, name: 'Loaded Fries', price: 120, emoji: '🍟', desc: 'Cheese sauce, bacon bits, jalapeños' },
  { id: 5, name: 'Onion Rings', price: 90, emoji: '🧅', desc: 'Beer-battered, served with ranch' },
  { id: 6, name: 'Milkshake', price: 110, emoji: '🥤', desc: 'Vanilla, chocolate, or strawberry' },
  { id: 7, name: 'Apple Pie Slice', price: 95, emoji: '🥧', desc: 'Grandma\'s recipe, à la mode +$30' },
  { id: 8, name: 'Black Coffee', price: 60, emoji: '☕', desc: 'Bottomless refills while you wait' },
]

let orderCounter = 0

function App() {
  const [view, setView] = useState('customer')
  const [orders, setOrders] = useState([])

  const submitOrder = useCallback((cart, pickupName) => {
    orderCounter += 1
    const newOrder = {
      id: orderCounter,
      pickupName,
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      timestamp: new Date().toLocaleString('zh-TW'),
      status: 'received',
    }
    setOrders(prev => [newOrder, ...prev])
    return newOrder.id
  }, [])

  const updateStatus = useCallback((orderId, newStatus) => {
    setOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
    )
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="logo">🍔 Ed's Diner</h1>
        <nav className="view-toggle">
          <button
            className={view === 'customer' ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => setView('customer')}
          >
            Customer View
          </button>
          <button
            className={view === 'counter' ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => setView('counter')}
          >
            Counter View
          </button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'customer' ? (
          <CustomerView menu={MENU} onSubmit={submitOrder} />
        ) : (
          <CounterView orders={orders} onUpdateStatus={updateStatus} />
        )}
      </main>

      <footer className="app-footer">
        Demo only — no backend, no payment processing, orders reset on refresh
      </footer>
    </div>
  )
}

export default App


import { useState } from 'react'
import Products from './pages/Products'
import POS from './pages/POS'
import Sales from './pages/Sales'
import Inventory from './pages/Inventory'
import Purchases from './pages/Purchases'
import Customers from './pages/Customers'
import Expenses from './pages/Expenses'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import IMEI from './pages/IMEI'
import Warranty from './pages/Warranty'
import './App.css'

function App() {
  const [page, setPage] = useState('Dashboard')

  // Read saved data from localStorage
  const getData = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || []
    } catch {
      return []
    }
  }

  const sales = getData('mobilepos_sales')
  const products = getData('mobilepos_products')
  const customers = getData('mobilepos_customers')
  const expenses = getData('mobilepos_expenses')
  const purchases = getData('mobilepos_purchases')

  const totalSales = sales.reduce(
    (sum, sale) => sum + Number(sale.total || 0), 0
  )

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0), 0
  )

  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + Number(purchase.total || 0), 0
  )

  const money = (amount) => `Rs. ${amount.toLocaleString()}`

  const recentSales = [...sales].reverse().slice(0, 5)

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>MobilePOS</h2>

        <nav>
          <a className={page === 'Dashboard' ? 'active' : ''} onClick={() => setPage('Dashboard')}>Dashboard</a>
          <a className={page === 'Products' ? 'active' : ''} onClick={() => setPage('Products')}>Products</a>
          <a className={page === 'Inventory' ? 'active' : ''} onClick={() => setPage('Inventory')}>Inventory</a>
          <a className={page === 'POS' ? 'active' : ''} onClick={() => setPage('POS')}>POS Billing</a>
          <a className={page === 'Sales' ? 'active' : ''} onClick={() => setPage('Sales')}>Sales History</a>
          <a className={page === 'Customers' ? 'active' : ''} onClick={() => setPage('Customers')}>Customers</a>
          <a className={page === 'Purchases' ? 'active' : ''} onClick={() => setPage('Purchases')}>Purchases</a>
          <a className={page === 'IMEI' ? 'active' : ''} onClick={() => setPage('IMEI')}>IMEI Management</a>
          <a className={page === 'Warranty' ? 'active' : ''} onClick={() => setPage('Warranty')}>Warranty Management</a>
          <a className={page === 'Expenses' ? 'active' : ''} onClick={() => setPage('Expenses')}>Expenses</a>
          <a className={page === 'Reports' ? 'active' : ''} onClick={() => setPage('Reports')}>Reports</a>
          <a className={page === 'Settings' ? 'active' : ''} onClick={() => setPage('Settings')}>Settings</a>
         
        </nav>
      </aside>

      <main className="main-content">

        {page === 'Dashboard' ? (

          <>
            <header>
              <div>
                <h1>Dashboard</h1>
                <p>Welcome to MobilePOS Management System</p>
              </div>

              <button className="user-btn">Admin</button>
            </header>

            <section className="stats">

              <div className="stat-card">
                <p>Total Sales</p>
                <h2>{money(totalSales)}</h2>
              </div>

              <div className="stat-card">
                <p>Total Purchases</p>
                <h2>{money(totalPurchases)}</h2>
              </div>

              <div className="stat-card">
                <p>Total Expenses</p>
                <h2>{money(totalExpenses)}</h2>
              </div>

              <div className="stat-card">
                <p>Total Products</p>
                <h2>{products.length}</h2>
              </div>

              <div className="stat-card">
                <p>Total Customers</p>
                <h2>{customers.length}</h2>
              </div>

              <div className="stat-card">
                <p>Sales Transactions</p>
                <h2>{sales.length}</h2>
              </div>

            </section>

            <section className="recent">
              <h2>Recent Transactions</h2>

              <table>
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {recentSales.length === 0 ? (
                    <tr>
                      <td colSpan="4">No transactions yet</td>
                    </tr>
                  ) : (
                    recentSales.map((sale) => (
                      <tr key={sale.id}>
                        <td>{sale.id}</td>
                        <td>{sale.customerName || 'Walk-in Customer'}</td>
                        <td>{sale.date}</td>
                        <td>{money(Number(sale.total || 0))}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </section>
          </>

        ) : page === 'Products' ? (

          <Products />

        ) : page === 'POS' ? (

          <POS />

        ) : page === 'Sales' ? (

          <Sales />

        ) : page === 'Inventory' ? (

          <Inventory />

        ) : page === 'Purchases' ? (

          <Purchases />

        ) : page === 'Customers' ? (

          <Customers />

        ) : page === 'Expenses' ? (

          <Expenses />

        ) : page === 'Reports' ? (

          <Reports />

        ) : page === 'Settings' ? (

          <Settings />

        ) :  page === 'IMEI' ? (

          <IMEI />

        )
         : page === 'Warranty' ? (

         <Warranty />
        )  :(

          <div className="recent">
            <h1>{page}</h1>
            <p>This module is coming soon.</p>
          </div>

        )}

      </main>
    </div>
  )
}

export default App

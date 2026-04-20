import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import axios from '../api/axios'
import '../styles/dashboard.css'

const Dashboard = () => {
  const [invoices, setInvoices] = useState([])

  useEffect(() => {
    axios.get('/invoices').then(res => setInvoices(res.data))
  }, [])

  const total   = invoices.reduce((s, i) => s + i.totalAmount, 0)
  const paid    = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.totalAmount, 0)
  const pending = invoices.filter(i => i.status === 'sent').reduce((s, i) => s + i.totalAmount, 0)
  const overdue = invoices.filter(i => i.status === 'overdue').length

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Dashboard</h1>
          <Link to="/invoices/create"><button className="btn btn-primary">+ New Invoice</button></Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Invoiced</p>
            <p className="stat-value indigo">₹{total.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p>Paid</p>
            <p className="stat-value green">₹{paid.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p>Pending</p>
            <p className="stat-value yellow">₹{pending.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p>Overdue</p>
            <p className="stat-value red">{overdue}</p>
          </div>
        </div>

        <p className="section-title">Recent Invoices</p>
        {invoices.slice(0, 5).map(inv => (
          <Link key={inv._id} to={`/invoices/${inv._id}`}>
            <div className="invoice-row">
              <div>
                <p className="invoice-row-title">{inv.invoiceNumber}</p>
                <p className="invoice-row-sub">{inv.clientId?.name}</p>
              </div>
              <p className="invoice-amount">₹{inv.totalAmount.toFixed(2)}</p>
            </div>
          </Link>
        ))}
        {invoices.length === 0 && <p className="empty-text">No invoices yet.</p>}
      </div>
    </div>
  )
}

export default Dashboard
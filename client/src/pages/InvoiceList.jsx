import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import InvoiceCard from '../components/InvoiceCard'
import axios from '../api/axios'
import '../styles/dashboard.css'
import '../styles/invoice.css'

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    axios.get('/invoices').then(res => setInvoices(res.data))
  }, [])

  const filtered = filter === 'all' ? invoices : invoices.filter(i => i.status === filter)

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Invoices</h1>
          <Link to="/invoices/create"><button className="btn btn-primary">+ New Invoice</button></Link>
        </div>

        <div className="filter-tabs">
          {['all', 'draft', 'sent', 'paid', 'overdue'].map(s => (
            <button
              key={s}
              className={`filter-tab ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >{s}</button>
          ))}
        </div>

        {filtered.map(inv => <InvoiceCard key={inv._id} invoice={inv} />)}
        {filtered.length === 0 && <p className="empty-text">No invoices found.</p>}
      </div>
    </div>
  )
}

export default InvoiceList
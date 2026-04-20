import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import '../styles/invoice.css'

const InvoiceCard = ({ invoice }) => (
  <Link to={`/invoices/${invoice._id}`} className="invoice-card">
    <div>
      <p className="invoice-row-title">{invoice.invoiceNumber}</p>
      <p className="invoice-row-sub">{invoice.clientId?.name}</p>
      <p className="invoice-card-due">Due: {new Date(invoice.dueDate).toLocaleDateString()}</p>
    </div>
    <div style={{ textAlign: 'right' }}>
      <p className="invoice-amount">₹{invoice.totalAmount.toFixed(2)}</p>
      <StatusBadge status={invoice.status} />
    </div>
  </Link>
)

export default InvoiceCard
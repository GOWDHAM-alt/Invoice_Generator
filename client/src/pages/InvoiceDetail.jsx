import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import StatusBadge from '../components/StatusBadge'
import axios from '../api/axios'
import jsPDF from 'jspdf'
import '../styles/dashboard.css'
import '../styles/invoice.css'

const InvoiceDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [invoice, setInvoice] = useState(null)

  useEffect(() => {
    axios.get(`/invoices/${id}`).then(res => setInvoice(res.data))
  }, [id])

  const updateStatus = async (status) => {
    const res = await axios.put(`/invoices/${id}`, { status })
    setInvoice(res.data)
  }

  const handleDelete = async () => {
    if (window.confirm('Delete this invoice?')) {
      await axios.delete(`/invoices/${id}`)
      navigate('/invoices')
    }
  }

  const downloadPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('INVOICE', 20, 20)
    doc.setFontSize(12)
    doc.text(`Invoice No: ${invoice.invoiceNumber}`, 20, 35)
    doc.text(`Client: ${invoice.clientId?.name}`, 20, 45)
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, 20, 55)
    doc.text(`Status: ${invoice.status.toUpperCase()}`, 20, 65)
    doc.line(20, 70, 190, 70)
    let y = 80
    invoice.lineItems.forEach(item => {
      doc.text(`${item.description}  x${item.quantity}  @₹${item.rate}  = ₹${item.amount}`, 20, y)
      y += 10
    })
    doc.line(20, y, 190, y)
    doc.setFontSize(14)
    doc.text(`Total: ₹${invoice.totalAmount.toFixed(2)}`, 20, y + 12)
    if (invoice.notes) doc.text(`Notes: ${invoice.notes}`, 20, y + 24)
    doc.save(`${invoice.invoiceNumber}.pdf`)
  }

  const generateInvoiceText = () => {
    let text = `INVOICE\n\n`
    text += `Invoice No: ${invoice.invoiceNumber}\n`
    text += `Client: ${invoice.clientId?.name}\n`
    text += `Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}\n`
    text += `Status: ${invoice.status.toUpperCase()}\n\n`
    text += `Items:\n`
    invoice.lineItems.forEach(item => {
      text += `${item.description}  x${item.quantity}  @₹${item.rate}  = ₹${item.amount}\n`
    })
    text += `\nTotal: ₹${invoice.totalAmount.toFixed(2)}\n`
    if (invoice.notes) text += `\nNotes: ${invoice.notes}\n`
    return text
  }

  const sendInvoice = async () => {
    try {
      const invoiceText = generateInvoiceText()
      await axios.post('/messages/send', {
        clientId: invoice.clientId._id,
        subject: 'Invoice',
        body: invoiceText
      })
      alert('Invoice sent successfully!')
      updateStatus('sent')
    } catch (error) {
      console.error('Error sending invoice:', error)
      alert('Failed to send invoice. Please try again.')
    }
  }

  if (!invoice) return <p style={{ padding: '32px', color: '#aaa' }}>Loading...</p>

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="detail-header">
          <div>
            <p className="detail-title">{invoice.invoiceNumber}</p>
            <p className="detail-sub">{invoice.clientId?.name} · {invoice.clientId?.email}</p>
          </div>
          <StatusBadge status={invoice.status} />
        </div>

        <div className="detail-card">
          <div className="detail-meta">
            <span>Issue Date: {new Date(invoice.issueDate).toLocaleDateString()}</span>
            <span>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</span>
          </div>

          <table className="detail-table">
            <thead>
              <tr>
                <th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems.map((item, i) => (
                <tr key={i}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.rate}</td>
                  <td>₹{item.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="detail-total">
            {invoice.tax > 0 && <p style={{ fontSize: '13px', color: '#aaa' }}>Tax: {invoice.tax}%</p>}
            {invoice.discount > 0 && <p style={{ fontSize: '13px', color: '#aaa' }}>Discount: ₹{invoice.discount}</p>}
            <p className="detail-total-amount">Total: ₹{invoice.totalAmount.toFixed(2)}</p>
          </div>

          {invoice.notes && <p className="detail-notes">Notes: {invoice.notes}</p>}
        </div>

        <div className="action-buttons">
          <button className="btn btn-primary" onClick={downloadPDF}>Download PDF</button>
          <button className="btn btn-secondary" onClick={sendInvoice}>Send Invoice</button>
          {invoice.status !== 'paid' && (
            <button className="btn btn-success" onClick={() => updateStatus('paid')}>Mark as Paid</button>
          )}
          {invoice.status === 'draft' && (
            <button className="btn btn-blue" onClick={() => updateStatus('sent')}>Mark as Sent</button>
          )}
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default InvoiceDetail
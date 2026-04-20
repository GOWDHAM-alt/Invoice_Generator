import { useEffect, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import LineItemRow from '../components/LineItemRow'
import axios from '../api/axios'
import '../styles/dashboard.css'
import '../styles/invoice.css'
import '../styles/auth.css'

const CreateInvoice = () => {
  const [clients, setClients] = useState([])
  const navigate = useNavigate()
  const { register, handleSubmit, control, watch } = useForm({
    defaultValues: { lineItems: [{ description: '', quantity: 1, rate: 0 }] }
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'lineItems' })

  useEffect(() => {
    axios.get('/clients').then(res => setClients(res.data))
  }, [])

  const lineItems = watch('lineItems')
  const total = lineItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0), 0)

  const onSubmit = async (data) => {
    const enriched = {
      ...data,
      lineItems: data.lineItems.map(item => ({
        ...item,
        amount: (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)
      }))
    }
    await axios.post('/invoices', enriched)
    navigate('/invoices')
  }

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="page-header"><h1>Create Invoice</h1></div>
        <form onSubmit={handleSubmit(onSubmit)} className="create-form">

          <div className="form-row">
            <div className="form-group">
              <label>Client</label>
              <select {...register('clientId', { required: true })}>
                <option value="">Select client</option>
                {clients.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input {...register('dueDate', { required: true })} type="date" />
            </div>
          </div>

          <div className="line-items-header">
            <span>Description</span><span>Qty</span><span>Rate</span><span>Amount</span><span></span>
          </div>
          {fields.map((field, index) => (
            <LineItemRow key={field.id} index={index} register={register} watch={watch} remove={remove} />
          ))}
          <button type="button" className="add-item-btn" onClick={() => append({ description: '', quantity: 1, rate: 0 })}>
            + Add Line Item
          </button>

          <div className="form-row" style={{ marginTop: '16px' }}>
            <div className="form-group">
              <label>Tax (%)</label>
              <input {...register('tax')} type="number" defaultValue={0} />
            </div>
            <div className="form-group">
              <label>Discount (₹)</label>
              <input {...register('discount')} type="number" defaultValue={0} />
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea {...register('notes')} rows={3} placeholder="Payment terms, thank you note..." />
          </div>

          <div className="invoice-total">
            <p className="invoice-total-amount">Total: <span>₹{total.toFixed(2)}</span></p>
            <button type="submit" className="btn btn-primary">Save Invoice</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateInvoice
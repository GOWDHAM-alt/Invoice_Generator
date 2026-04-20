import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Navbar from '../components/Navbar'
import axios from '../api/axios'
import '../styles/dashboard.css'
import '../styles/clients.css'

const Clients = () => {
  const [clients, setClients] = useState([])
  const [showForm, setShowForm] = useState(false)
  const { register, handleSubmit, reset } = useForm()

  const fetchClients = () => axios.get('/clients').then(res => setClients(res.data))
  useEffect(() => { fetchClients() }, [])

  const onSubmit = async (data) => {
    await axios.post('/clients', data)
    reset()
    setShowForm(false)
    fetchClients()
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this client?')) {
      await axios.delete(`/clients/${id}`)
      fetchClients()
    }
  }

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Clients</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>+ Add Client</button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit(onSubmit)} className="client-form">
            <input {...register('name')} placeholder="Client Name" className="form-group input" required />
            <input {...register('email')} placeholder="Email" type="email" required />
            <input {...register('phone')} placeholder="Phone" />
            <input {...register('address')} placeholder="Address" />
            <button type="submit" className="btn btn-primary client-form-submit">Save Client</button>
          </form>
        )}

        {clients.map(client => (
          <div key={client._id} className="client-card">
            <div>
              <p className="client-name">{client.name}</p>
              <p className="client-info">{client.email}{client.phone && ` · ${client.phone}`}</p>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(client._id)}>Delete</button>
          </div>
        ))}
        {clients.length === 0 && <p className="empty-text">No clients added yet.</p>}
      </div>
    </div>
  )
}

export default Clients
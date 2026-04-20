import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import axios from '../api/axios'
import '../styles/messages.css'
import '../styles/dashboard.css'

const Messages = () => {
  const [clients, setClients] = useState([])
  const [selectedClient, setSelectedClient] = useState(null)
  const [messages, setMessages] = useState([])
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    axios.get('/clients').then(res => setClients(res.data))
  }, [])

  const selectClient = async (client) => {
    setSelectedClient(client)
    setMessages([])
    const res = await axios.get(`/messages/${client._id}`)
    setMessages(res.data)
  }

  const handleSend = async () => {
    if (!subject.trim() || !body.trim()) return alert('Subject and message are required')
    setSending(true)
    try {
      await axios.post('/messages/send', {
        clientId: selectedClient._id,
        subject,
        body,
      })
      setSubject('')
      setBody('')
      // Refresh history
      const res = await axios.get(`/messages/${selectedClient._id}`)
      setMessages(res.data)
      alert('Email sent successfully!')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send email')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="messages-page">
      <Navbar />
      <div className="messages-layout">

        {/* Client Sidebar */}
        <div className="client-list">
          <p className="client-list-title">Clients</p>
          {clients.map(client => (
            <div
              key={client._id}
              className={`client-list-item ${selectedClient?._id === client._id ? 'active' : ''}`}
              onClick={() => selectClient(client)}
            >
              <p className="client-list-name">{client.name}</p>
              <p className="client-list-email">{client.email}</p>
            </div>
          ))}
          {clients.length === 0 && (
            <p style={{ padding: '16px', fontSize: '13px', color: '#bbb' }}>No clients yet</p>
          )}
        </div>

        {/* Right Panel */}
        {selectedClient ? (
          <div className="message-panel">

            {/* Compose */}
            <div className="message-compose">
              <h3>Send Email to {selectedClient.name}</h3>
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={e => setSubject(e.target.value)}
              />
              <textarea
                placeholder={`Write your message to ${selectedClient.name}...`}
                value={body}
                onChange={e => setBody(e.target.value)}
                rows={5}
              />
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <button className="send-btn" onClick={handleSend} disabled={sending}>
                  {sending ? 'Sending...' : 'Send Email'}
                </button>
                {sending && <span className="sending-indicator">Sending to {selectedClient.email}...</span>}
              </div>
            </div>

            {/* History */}
            <div className="message-history">
              <h3>Message History</h3>
              {messages.length === 0 && (
                <p style={{ color: '#bbb', fontSize: '13px' }}>No messages sent to this client yet.</p>
              )}
              {messages.map(msg => (
                <div key={msg._id} className="message-item">
                  <div className="message-item-header">
                    <p className="message-subject">{msg.subject}</p>
                    <p className="message-date">
                      {new Date(msg.createdAt).toLocaleDateString()} {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <p className="message-body">{msg.body}</p>
                  <p className={msg.status === 'sent' ? 'message-status-sent' : 'message-status-failed'}>
                    {msg.status === 'sent' ? '✓ Sent' : '✗ Failed'}
                  </p>
                </div>
              ))}
            </div>

          </div>
        ) : (
          <div className="no-client-selected">
            👈 Select a client to send a message
          </div>
        )}

      </div>
    </div>
  )
}

export default Messages
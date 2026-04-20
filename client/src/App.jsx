import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'


import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import InvoiceList from './pages/InvoiceList'
import CreateInvoice from './pages/CreateInvoice'
import InvoiceDetail from './pages/InvoiceDetail'
import Messages from './pages/Messages'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route path="/" element={
            <PrivateRoute><Dashboard /></PrivateRoute>
          } />
          <Route path="/clients" element={
            <PrivateRoute><Clients /></PrivateRoute>
          } />
          <Route path="/invoices" element={
            <PrivateRoute><InvoiceList /></PrivateRoute>
          } />
          <Route path="/invoices/create" element={
            <PrivateRoute><CreateInvoice /></PrivateRoute>
          } />
          <Route path="/invoices/:id" element={
            <PrivateRoute><InvoiceDetail /></PrivateRoute>
          } />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />

          <Route path="/messages" element={
            <PrivateRoute><Messages /></PrivateRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
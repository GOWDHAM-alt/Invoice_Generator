const Invoice = require('../models/Invoice');
const generateInvoiceNumber = require('../utils/generateInvoiceNumber');

// GET all invoices
const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.user._id }).populate('clientId', 'name email');
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single invoice
const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate('clientId');
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST create invoice
const createInvoice = async (req, res) => {
  const { clientId, dueDate, lineItems, notes, tax, discount } = req.body;
  try {
    const totalAmount = lineItems.reduce((sum, item) => sum + item.amount, 0);
    const invoiceNumber = await generateInvoiceNumber();

    const invoice = await Invoice.create({
      userId: req.user._id,
      clientId,
      invoiceNumber,
      dueDate,
      lineItems,
      totalAmount,
      notes,
      tax: tax || 0,
      discount: discount || 0,
    });
    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update invoice status
const updateInvoiceStatus = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    if (invoice.userId.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    invoice.status = req.body.status || invoice.status;
    const updated = await invoice.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE invoice
const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    if (invoice.userId.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    await invoice.deleteOne();
    res.json({ message: 'Invoice removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInvoices, getInvoiceById, createInvoice, updateInvoiceStatus, deleteInvoice };
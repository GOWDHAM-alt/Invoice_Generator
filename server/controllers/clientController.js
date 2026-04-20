const Client = require('../models/Client');

// GET all clients for logged in user
const getClients = async (req, res) => {
  try {
    const clients = await Client.find({ userId: req.user._id });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST create client
const createClient = async (req, res) => {
  const { name, email, phone, address } = req.body;
  try {
    const client = await Client.create({ userId: req.user._id, name, email, phone, address });
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update client
const updateClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found' });
    if (client.userId.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    const updated = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE client
const deleteClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found' });
    if (client.userId.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    await client.deleteOne();
    res.json({ message: 'Client removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getClients, createClient, updateClient, deleteClient };
const Message = require('../models/Message');
const Client = require('../models/Client');
const sendEmail = require('../utils/sendEmail');

// POST /api/messages/send
const sendMessage = async (req, res) => {
  const { clientId, subject, body } = req.body;

  try {
    // Validate input
    if (!clientId || !subject || !body) {
      return res.status(400).json({ message: 'Missing required fields: clientId, subject, or body' });
    }

    const client = await Client.findById(clientId);
    if (!client) return res.status(404).json({ message: 'Client not found' });

    console.log(`📨 Attempting to send email to ${client.email}...`);

    // Send email
    try {
      await sendEmail({ to: client.email, subject, body });
    } catch (emailError) {
      console.error(`❌ Email send failed for ${client.email}:`, emailError.message);
      throw emailError;
    }

    // Save to history
    const message = await Message.create({
      userId: req.user._id,
      clientId,
      subject,
      body,
      status: 'sent',
    });

    console.log('✅ Message saved to database with status: sent');
    res.status(201).json({ message: 'Email sent successfully', data: message });
  } catch (error) {
    console.error('❌ Message send failed:', error.message);
    
    // Try to save failed message to history
    try {
      await Message.create({
        userId: req.user._id,
        clientId,
        subject,
        body,
        status: 'failed',
      });
      console.log('⚠️ Failed message logged to database');
    } catch (dbError) {
      console.error('❌ Failed to log failed message to database:', dbError.message);
    }

    res.status(500).json({ 
      message: 'Failed to send email', 
      error: error.message,
      details: 'Check server logs for more information'
    });
  }
};

// GET /api/messages/:clientId
const getMessagesByClient = async (req, res) => {
  try {
    const messages = await Message.find({
      userId: req.user._id,
      clientId: req.params.clientId,
    }).sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/messages
const getAllMessages = async (req, res) => {
  try {
    const messages = await Message.find({ userId: req.user._id })
      .populate('clientId', 'name email')
      .sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getMessagesByClient, getAllMessages };
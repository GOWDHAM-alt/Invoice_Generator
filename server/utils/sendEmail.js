const nodemailer = require('nodemailer');

// Validate email configuration on startup
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error('❌ ERROR: EMAIL_USER or EMAIL_PASS environment variables are not set!');
  console.error('Add these to your .env file:');
  console.error('EMAIL_USER=your-email@gmail.com');
  console.error('EMAIL_PASS=your-app-password (not regular password)');
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter connection on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email transporter error:', error.message);
  } else {
    console.log('✅ Email transporter is ready to send messages');
  }
});

const sendEmail = async ({ to, subject, body }) => {
  try {
    // Validate input
    if (!to || !subject || !body) {
      throw new Error('Missing required fields: to, subject, or body');
    }

    const mailOptions = {
      from: `"InvoiceApp" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: `
        <div style="font-family: Segoe UI, sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #4f46e5;">InvoiceApp</h2>
          <hr style="border: none; border-top: 1px solid #eee;" />
          <div style="margin-top: 16px; font-size: 15px; color: #333; line-height: 1.6;">
            ${body.replace(/\n/g, '<br/>')}
          </div>
          <hr style="border: none; border-top: 1px solid #eee; margin-top: 24px;" />
          <p style="font-size: 12px; color: #aaa;">Sent via InvoiceApp</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully to:', to);
    console.log('📧 Message ID:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Error sending email to', to, ':', error.message);
    throw error;
  }
};

module.exports = sendEmail;
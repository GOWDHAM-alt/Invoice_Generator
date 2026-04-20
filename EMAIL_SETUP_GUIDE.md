# Email Configuration Guide

## Issues Fixed
✅ Added comprehensive error logging  
✅ Added startup validation  
✅ Added input validation  
✅ Added transporter verification  
✅ Improved error messages  

## ⚠️ Critical: Gmail Setup Required

Your `.env` file has email configuration, but Gmail blocks regular passwords for SMTP. Follow these steps:

### Step 1: Enable 2-Factor Authentication
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Click "Security" in the left sidebar
3. Scroll to "2-Step Verification" and enable it
4. Complete the verification process

### Step 2: Generate App Password
1. After 2FA is enabled, go back to Security settings
2. Scroll down to "App passwords" (only appears after 2FA is enabled)
3. Select "Mail" and "Windows Computer"
4. Google will generate a 16-character password
5. **Copy this password** - this is what goes in your `.env` file

### Step 3: Update .env File
Replace the `EMAIL_PASS` value with the 16-character app password:

```env
EMAIL_USER=gowdhamrathinasamy@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx  ← Replace with your app password
```

### Step 4: Restart Server
```bash
npm run dev
```

You should see in the console:
```
✅ Email transporter is ready to send messages
```

## Troubleshooting

If you see this error:
```
❌ Error sending email: Invalid login: 535-5.7.8 Username and password not accepted
```
**Solution**: Your app password is incorrect. Generate a new one and update `.env`

If you see this error:
```
❌ Error sending email: connect ECONNREFUSED
```
**Solution**: Check your internet connection

If you see this error:
```
❌ ERROR: EMAIL_USER or EMAIL_PASS environment variables are not set!
```
**Solution**: Make sure `.env` file exists in the `server/` folder with both variables

## Testing Email Sending

Use Postman or cURL to test:

```bash
POST http://localhost:5000/api/messages/send
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "clientId": "60d5ec49c1234567890abc12",
  "subject": "Test Email",
  "body": "This is a test email from InvoiceApp"
}
```

Check the server console for detailed logs showing:
```
✅ Email sent successfully to: client@example.com
📧 Message ID: <message-id>
✅ Message saved to database with status: sent
```

## Switching to Different Email Provider

To use a different email service instead of Gmail (like SendGrid, Mailgun, etc.), update `sendEmail.js`:

```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.your-provider.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

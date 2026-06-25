const nodemailer = require('nodemailer');
require('dotenv').config();

// Create a transport object using the SMTP details from your .env file
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // STARTTLS uses port 587, so secure should be false
    tls: {
        rejectUnauthorized: false, // this is needed to bypass any SSL certificate issues (for testing)
    },
    auth: {
        user: process.env.EMAIL, // Use the email provided by Ethereal
        pass: process.env.EMAIL_PASSWORD, // Use the password provided by Ethereal
    },
});

// Function to send a reset email
const sendResetEmail = async (email, code) => {
    // HTML content for the email
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Password Reset</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                }
                .email-container {
                    background-color: #ffffff;
                    padding: 20px;
                    border-radius: 8px;
                    width: 100%;
                    max-width: 600px;
                    margin: 40px auto;
                }
                .email-header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .email-header h1 {
                    font-size: 24px;
                    color: #333333;
                    margin: 0;
                }
                .email-content {
                    font-size: 16px;
                    color: #555555;
                    line-height: 1.6;
                }
                .button {
                    display: inline-block;
                    background-color: #4CAF50;
                    color: #ffffff;
                    padding: 15px 25px;
                    border-radius: 5px;
                    text-decoration: none;
                    font-weight: bold;
                    margin-top: 20px;
                }
                .button:hover {
                    background-color: #45a049;
                }
                .footer {
                    text-align: center;
                    margin-top: 40px;
                    font-size: 14px;
                    color: #888888;
                }
            </style>
        </head>
        <body>
            <div class="email-container">
                <div class="email-header">
                    <h1>Password Reset Request</h1>
                </div>
                <div class="email-content">
                    <p>Hello,</p>
                    <p>We received a request to reset your password. Please click the button below to reset your password.</p>
                    <p>Your reset code is: <strong>${code}</strong></p>
                    <p>If you didn't request a password reset, please ignore this email.</p>
                </div>
                <div class="footer">
                    <p>Best regards,<br>Your Company Team</p>
                </div>
            </div>
        </body>
        </html>
    `;

    // Mail options with HTML content
    const mailOptions = {
        from: process.env.EMAIL, // Sender address
        to: email, // Receiver address
        subject: 'Password Reset Code', // Subject line
        html: htmlContent, // HTML body content
    };

    // Send the email
    return transporter.sendMail(mailOptions);
};

module.exports = { sendResetEmail };

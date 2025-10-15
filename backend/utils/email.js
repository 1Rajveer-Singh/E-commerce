import nodemailer from 'nodemailer';

// Create email transporter
const createTransporter = () => {
  if (process.env.NODE_ENV === 'production') {
    // Production email configuration (e.g., SendGrid, AWS SES, etc.)
    return nodemailer.createTransporter({
      service: 'gmail', // or your email service
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  } else {
    // Development: Use Ethereal Email for testing
    return nodemailer.createTransporter({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: 'ethereal.user@ethereal.email',
        pass: 'ethereal.pass',
      },
    });
  }
};

// Email templates
const getEmailTemplate = (template, data) => {
  switch (template) {
    case 'emailVerification':
      return {
        subject: 'Verify Your Email - Elecxo',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Welcome to Elecxo!</h2>
            <p>Hi ${data.firstName},</p>
            <p>Thank you for registering with Elecxo. Please verify your email address by clicking the button below:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${data.verificationLink}" 
                 style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p><a href="${data.verificationLink}">${data.verificationLink}</a></p>
            <p>This link will expire in 24 hours.</p>
            <p>If you didn't create an account with us, please ignore this email.</p>
            <hr>
            <p style="color: #666; font-size: 12px;">Best regards,<br>The Elecxo Team</p>
          </div>
        `
      };

    case 'passwordReset':
      return {
        subject: 'Password Reset - Elecxo',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Password Reset Request</h2>
            <p>Hi ${data.firstName},</p>
            <p>You requested to reset your password for your Elecxo account. Click the button below to reset it:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${data.resetLink}" 
                 style="background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
              </a>
            </div>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p><a href="${data.resetLink}">${data.resetLink}</a></p>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
            <hr>
            <p style="color: #666; font-size: 12px;">Best regards,<br>The Elecxo Team</p>
          </div>
        `
      };

    case 'welcome':
      return {
        subject: 'Welcome to Elecxo!',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Welcome to Elecxo!</h2>
            <p>Hi ${data.firstName},</p>
            <p>Welcome to Elecxo! Your account has been successfully verified and you can now enjoy all our features.</p>
            <p>Here's what you can do now:</p>
            <ul>
              <li>Browse our extensive product catalog</li>
              <li>Add items to your wishlist</li>
              <li>Get personalized recommendations</li>
              <li>Track your orders</li>
              <li>Manage your profile and preferences</li>
            </ul>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.CLIENT_URL}" 
                 style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Start Shopping
              </a>
            </div>
            <p>If you have any questions, feel free to contact our support team.</p>
            <hr>
            <p style="color: #666; font-size: 12px;">Best regards,<br>The Elecxo Team</p>
          </div>
        `
      };

    case 'orderConfirmation':
      return {
        subject: `Order Confirmation - #${data.orderNumber}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Order Confirmation</h2>
            <p>Hi ${data.firstName},</p>
            <p>Thank you for your order! We've received your order and are processing it.</p>
            <div style="background-color: #f8f9fa; padding: 20px; margin: 20px 0; border-radius: 5px;">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> #${data.orderNumber}</p>
              <p><strong>Order Date:</strong> ${data.orderDate}</p>
              <p><strong>Total Amount:</strong> $${data.totalAmount}</p>
            </div>
            <p>You'll receive another email when your order ships with tracking information.</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.CLIENT_URL}/orders/${data.orderId}" 
                 style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Track Your Order
              </a>
            </div>
            <hr>
            <p style="color: #666; font-size: 12px;">Best regards,<br>The Elecxo Team</p>
          </div>
        `
      };

    default:
      return {
        subject: 'Notification from Elecxo',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <p>${data.message || 'Thank you for using Elecxo!'}</p>
          </div>
        `
      };
  }
};

// Send email function
export const sendEmail = async ({ to, subject, template, data }) => {
  try {
    const transporter = createTransporter();
    
    let emailContent;
    if (template) {
      emailContent = getEmailTemplate(template, data);
      subject = emailContent.subject;
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@elecxo.com',
      to,
      subject: subject || emailContent?.subject,
      html: emailContent?.html || data?.html || data?.message
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return result;

  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Send bulk email function
export const sendBulkEmail = async (emails) => {
  try {
    const transporter = createTransporter();
    const results = [];

    for (const email of emails) {
      try {
        const result = await sendEmail(email);
        results.push({ success: true, email: email.to, messageId: result.messageId });
      } catch (error) {
        results.push({ success: false, email: email.to, error: error.message });
      }
    }

    return results;
  } catch (error) {
    console.error('Error sending bulk emails:', error);
    throw error;
  }
};
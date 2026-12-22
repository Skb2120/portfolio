import nodemailer from 'nodemailer';

let transporter = null;

export function isEmailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransporter() {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  return transporter;
}

export async function sendContactNotification(toEmail, toName, messageData) {
  try {
    if (!isEmailConfigured() || !toEmail) return { success: false, configured: false, message: 'Email notification is not configured.' };
    const transport = getTransporter();
    const mailOptions = {
      from: `"${process.env.SMTP_FROM_NAME || 'SKB Portfolio'}" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: `New Contact Form Submission from ${toName}`,
      text: [
        'New contact form submission',
        `Name: ${messageData.name}`,
        `Email: ${messageData.email}`,
        `Phone: ${messageData.phone || 'Not provided'}`,
        `Service/Domain: ${messageData.service || 'Not specified'}`,
        `Project idea: ${messageData.project_idea || 'Not provided'}`,
        `Message: ${messageData.message}`
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; background: #0a0a1a; color: #e0e0e0; padding: 30px; border-radius: 12px;">
          <h2 style="color: #00e5ff; border-bottom: 2px solid #00e5ff; padding-bottom: 10px;">
            📩 New Contact Form Submission
          </h2>
          <p style="font-size: 16px;"><strong>Name:</strong> ${messageData.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${messageData.email}" style="color: #00e5ff;">${messageData.email}</a></p>
          <p><strong>Phone:</strong> ${messageData.phone || 'Not provided'}</p>
          <p><strong>Service/Domain:</strong> ${messageData.service || 'Not specified'}</p>
          <div style="background: #1a1a2e; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <strong>Project Idea:</strong>
            <p style="margin: 10px 0 0;">${messageData.project_idea || 'Not provided'}</p>
          </div>
          <div style="background: #1a1a2e; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <strong>Message:</strong>
            <p style="margin: 10px 0 0;">${messageData.message}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">
            Submitted at: ${new Date().toLocaleString()}
          </p>
        </div>
      `
    };

    const info = await transport.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Admin notification email failed:', {
      code: error.code,
      responseCode: error.responseCode,
      command: error.command
    });
    return { success: false, configured: true, errorCode: error.code, message: 'Email delivery failed. Check SMTP settings.' };
  }
}

export async function sendAcknowledgmentEmail(toEmail, toName) {
  try {
    if (!isEmailConfigured()) return { success: false, configured: false, message: 'Email notification is not configured.' };
    const transport = getTransporter();
    const mailOptions = {
      from: `"${process.env.SMTP_FROM_NAME || 'SKB Portfolio'}" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: `Thank you for contacting me, ${toName}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; background: #0a0a1a; color: #e0e0e0; padding: 30px; border-radius: 12px;">
          <h2 style="color: #00e5ff;">Thank You! 🙏</h2>
          <p>Hi <strong>${toName}</strong>,</p>
          <p>Thank you for reaching out through my portfolio. I have received your message and will get back to you as soon as possible (typically within 24 hours).</p>
          <p>In the meantime, feel free to check out my projects and skills.</p>
          <div style="margin: 20px 0; padding: 15px; background: linear-gradient(135deg, #00e5ff, #10b981); border-radius: 8px; text-align: center;">
            <p style="margin: 0; font-weight: bold;">"Thank you for contacting me! I'll reach you ASAP."</p>
          </div>
          <p>Best regards,<br><strong>Sarathkumar Balaji (SKB)</strong><br>
          Embedded Systems & IoT Engineer</p>
          <p style="color: #888; font-size: 12px;">© ${new Date().getFullYear()} SKB Portfolio. All rights reserved.</p>
        </div>
      `
    };

    const info = await transport.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Sender acknowledgment email failed:', {
      code: error.code,
      responseCode: error.responseCode,
      command: error.command
    });
    return { success: false, configured: true, errorCode: error.code, message: 'Acknowledgment email delivery failed. Check SMTP settings.' };
  }
}

export default { sendContactNotification, sendAcknowledgmentEmail };

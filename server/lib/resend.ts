import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email};
}

export async function getUncachableResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail || 'onboarding@resend.dev'
  };
}

export async function sendBookingNotification(bookingData: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  rentalType: string;
  rentalItemId: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  additionalRequests?: string;
  totalPrice: string;
}) {
  try {
    const { client, fromEmail } = await getUncachableResendClient();

    const rentalTypeDisplay = bookingData.rentalType.charAt(0).toUpperCase() + bookingData.rentalType.slice(1);
    
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
            .label { font-weight: bold; color: #7c3aed; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 2px solid #7c3aed; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚗 New Booking Request</h1>
              <p>Plugg of Miami</p>
            </div>
            <div class="content">
              <h2>New ${rentalTypeDisplay} Rental Booking</h2>
              
              <div class="info-row">
                <span class="label">Customer Name:</span> ${bookingData.customerName}
              </div>
              <div class="info-row">
                <span class="label">Email:</span> ${bookingData.customerEmail}
              </div>
              <div class="info-row">
                <span class="label">Phone:</span> ${bookingData.customerPhone}
              </div>
              <div class="info-row">
                <span class="label">Rental Type:</span> ${rentalTypeDisplay}
              </div>
              <div class="info-row">
                <span class="label">Pickup Date:</span> ${new Date(bookingData.pickupDate).toLocaleString()}
              </div>
              <div class="info-row">
                <span class="label">Return Date:</span> ${new Date(bookingData.returnDate).toLocaleString()}
              </div>
              <div class="info-row">
                <span class="label">Pickup Location:</span> ${bookingData.pickupLocation}
              </div>
              ${bookingData.additionalRequests ? `
              <div class="info-row">
                <span class="label">Additional Requests:</span><br/>
                ${bookingData.additionalRequests}
              </div>
              ` : ''}
              <div class="info-row">
                <span class="label">Total Price:</span> $${bookingData.totalPrice}
              </div>
              
              <div class="footer">
                <p><strong>Contact Information:</strong></p>
                <p>📞 (561) 873-6288</p>
                <p>📧 contactpomgroup@gmail.com</p>
                <p>📍 2187 SW 1st Street, Miami, FL 33135</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await client.emails.send({
      from: fromEmail,
      to: ['contactpomgroup@gmail.com'],
      subject: `New ${rentalTypeDisplay} Booking - ${bookingData.customerName}`,
      html: emailHtml,
    });

    console.log('Booking notification sent:', result);
    return result;
  } catch (error) {
    console.error('Error sending booking notification:', error);
    throw error;
  }
}

export async function sendCustomerConfirmation(bookingData: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  rentalType: string;
  rentalItemId: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  additionalRequests?: string;
  totalPrice: string;
}) {
  try {
    const { client, fromEmail } = await getUncachableResendClient();

    const rentalTypeDisplay = bookingData.rentalType.charAt(0).toUpperCase() + bookingData.rentalType.slice(1);
    
    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
            .label { font-weight: bold; color: #7c3aed; }
            .highlight { background: linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 2px solid #7c3aed; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✅ Booking Confirmed!</h1>
              <p>Plugg of Miami</p>
            </div>
            <div class="content">
              <p>Hi ${bookingData.customerName},</p>
              
              <p>Thank you for choosing Plugg of Miami! We're excited to confirm your ${rentalTypeDisplay.toLowerCase()} rental reservation.</p>
              
              <div class="highlight">
                <h2 style="margin: 0;">Your Booking Details</h2>
              </div>
              
              <div class="info-row">
                <span class="label">Rental Type:</span> ${rentalTypeDisplay}
              </div>
              <div class="info-row">
                <span class="label">Pickup Date:</span> ${new Date(bookingData.pickupDate).toLocaleString()}
              </div>
              <div class="info-row">
                <span class="label">Return Date:</span> ${new Date(bookingData.returnDate).toLocaleString()}
              </div>
              <div class="info-row">
                <span class="label">Pickup Location:</span> ${bookingData.pickupLocation}
              </div>
              ${bookingData.additionalRequests ? `
              <div class="info-row">
                <span class="label">Your Requests:</span><br/>
                ${bookingData.additionalRequests}
              </div>
              ` : ''}
              <div class="info-row">
                <span class="label">Estimated Total:</span> <strong style="color: #7c3aed; font-size: 1.2em;">$${bookingData.totalPrice}</strong>
              </div>
              
              <div style="background: #fff3cd; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px;">
                <strong>⏰ What's Next?</strong>
                <p style="margin: 10px 0 0 0;">Our team will contact you within 24 hours to finalize your reservation and provide additional details. Please have a valid driver's license and credit card ready.</p>
              </div>
              
              <div class="footer">
                <p><strong>Questions? We're Here to Help!</strong></p>
                <p>📞 <a href="tel:+15618736288" style="color: #7c3aed; text-decoration: none;">(561) 873-6288</a></p>
                <p>📧 <a href="mailto:contactpomgroup@gmail.com" style="color: #7c3aed; text-decoration: none;">contactpomgroup@gmail.com</a></p>
                <p>📍 2187 SW 1st Street, Miami, FL 33135</p>
                <p style="margin-top: 15px;">
                  <a href="https://www.instagram.com/pluggofmia" style="color: #7c3aed; text-decoration: none;">📸 Follow us on Instagram @pluggofmia</a>
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await client.emails.send({
      from: fromEmail,
      to: [bookingData.customerEmail],
      subject: `Your Plugg of Miami Booking Confirmation - ${rentalTypeDisplay}`,
      html: customerEmailHtml,
    });

    console.log('Customer confirmation sent to:', bookingData.customerEmail, result);
    return result;
  } catch (error) {
    console.error('Error sending customer confirmation:', error);
    throw error;
  }
}

export async function sendContactMessage(contactData: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  try {
    const { client, fromEmail } = await getUncachableResendClient();
    
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
            .label { font-weight: bold; color: #7c3aed; }
            .message-box { background: white; padding: 20px; border-left: 4px solid #7c3aed; border-radius: 4px; margin: 20px 0; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 2px solid #7c3aed; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💬 New Contact Message</h1>
              <p>Plugg of Miami</p>
            </div>
            <div class="content">
              <h2>New Message from Website</h2>
              
              <div class="info-row">
                <span class="label">Name:</span> ${contactData.name}
              </div>
              <div class="info-row">
                <span class="label">Email:</span> <a href="mailto:${contactData.email}" style="color: #7c3aed;">${contactData.email}</a>
              </div>
              ${contactData.phone ? `
              <div class="info-row">
                <span class="label">Phone:</span> <a href="tel:${contactData.phone}" style="color: #7c3aed;">${contactData.phone}</a>
              </div>
              ` : ''}
              
              <div class="message-box">
                <span class="label">Message:</span><br/><br/>
                ${contactData.message.replace(/\n/g, '<br/>')}
              </div>
              
              <div style="background: #e0f2fe; border-left: 4px solid #0ea5e9; padding: 15px; margin: 20px 0; border-radius: 4px;">
                <strong>📧 Quick Reply:</strong>
                <p style="margin: 10px 0 0 0;">
                  <a href="mailto:${contactData.email}?subject=Re: Your inquiry to Plugg of Miami" style="color: #0ea5e9; text-decoration: none;">
                    Click here to reply directly to ${contactData.name}
                  </a>
                </p>
              </div>
              
              <div class="footer">
                <p>This message was sent via the Plugg of Miami contact form</p>
                <p style="color: #999; font-size: 12px;">Received on ${new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await client.emails.send({
      from: fromEmail,
      to: ['contactpomgroup@gmail.com'],
      replyTo: contactData.email,
      subject: `Contact Form: ${contactData.name}`,
      html: emailHtml,
    });

    console.log('Contact message sent:', result);
    return result;
  } catch (error) {
    console.error('Error sending contact message:', error);
    throw error;
  }
}

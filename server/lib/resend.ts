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

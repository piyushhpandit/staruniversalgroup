import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Resend } from 'resend';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Initialize Resend (works with cloud deployments like Render)
const resend = new Resend(process.env.RESEND_API_KEY);

// Verify Resend configuration
if (process.env.RESEND_API_KEY) {
  console.log('✅ Resend email service configured');
  console.log('📧 Recipient email:', process.env.RECIPIENT_EMAIL || 'NOT SET');
  console.log('📧 From email:', process.env.FROM_EMAIL || 'Star Universal <onboarding@resend.dev>');
  
  // Warning about Resend limitations
  if (!process.env.FROM_EMAIL || process.env.FROM_EMAIL.includes('onboarding@resend.dev')) {
    console.warn('⚠️ Using default Resend domain - emails can only be sent to your Resend account email');
    console.warn('⚠️ To send to other recipients, verify a domain at resend.com/domains');
  }
} else {
  console.warn('⚠️ RESEND_API_KEY not set - email sending will fail');
}

const TYPE_LABELS = {
  event: 'Event Planning Inquiry',
  foundation: 'Foundation Inquiry',
  travel: 'Travel Inquiry',
  school: 'School Admission Enquiry',
};

const CONTACT_CONFIG = {
  event: {
    logPrefix: 'EVENT',
    displayName: 'Event',
    subjectPrefix: 'New Event Inquiry',
    requiredFields: ['name', 'email', 'phone', 'eventType', 'eventDate'],
  },
  foundation: {
    logPrefix: 'FOUNDATION',
    displayName: 'Foundation',
    subjectPrefix: 'New Foundation Inquiry',
    requiredFields: ['name', 'email', 'phone', 'inquiryType', 'message'],
  },
  travel: {
    logPrefix: 'TRAVEL',
    displayName: 'Travel',
    subjectPrefix: 'New Travel Inquiry',
    requiredFields: ['name', 'email', 'phone', 'tourType', 'destination', 'travelDate'],
  },
  school: {
    logPrefix: 'SCHOOL',
    displayName: 'School',
    subjectPrefix: 'New School Inquiry',
    requiredFields: ['name', 'email', 'phone', 'inquiryType', 'message'],
  },
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getEmailFields(data, type) {
  const fieldsByType = {
    event: [
      { label: 'Name', value: data.name },
      { label: 'Email', value: data.email },
      { label: 'Phone', value: data.phone },
      { label: 'Event Type', value: data.eventType },
      { label: 'Event Date', value: data.eventDate },
      { label: 'Guest Count', value: data.guestCount || 'Not specified' },
      { label: 'Budget', value: data.budget || 'Not specified' },
      { label: 'Venue Preference', value: data.venue || 'Not specified' },
      { label: 'Additional Details', value: data.message || 'None' },
    ],
    foundation: [
      { label: 'Name', value: data.name },
      { label: 'Email', value: data.email },
      { label: 'Phone', value: data.phone },
      { label: 'Organization', value: data.organization || 'Not specified' },
      { label: 'Inquiry Type', value: data.inquiryType },
      { label: 'Donation Amount', value: data.donationAmount || 'Not specified' },
      { label: 'Message', value: data.message },
    ],
    travel: [
      { label: 'Name', value: data.name },
      { label: 'Email', value: data.email },
      { label: 'Phone', value: data.phone },
      { label: 'Tour Type', value: data.tourType },
      { label: 'Destination', value: data.destination },
      { label: 'Travel Date', value: data.travelDate },
      { label: 'Number of Travelers', value: data.travelers || 'Not specified' },
      { label: 'Budget Range', value: data.budget || 'Not specified' },
      { label: 'Additional Requirements', value: data.message || 'None' },
    ],
    school: [
      { label: 'Parent / Guardian Name', value: data.name },
      { label: 'Email', value: data.email },
      { label: 'Phone', value: data.phone },
      { label: "Child's Name", value: data.childName || 'Not specified' },
      { label: 'Inquiry Type', value: data.inquiryType },
      { label: 'Class Applying For', value: data.classApplying || 'Not specified' },
      { label: 'Message', value: data.message },
    ],
  };

  return fieldsByType[type];
}

// Helper function to format email HTML
const formatEmailHTML = (data, type) => {
  const fieldRows = getEmailFields(data, type).map(field => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600; color: #333; width: 200px;">${escapeHtml(field.label)}:</td>
      <td style="padding: 8px; border-bottom: 1px solid #eee; color: #666;">${escapeHtml(field.value)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
          table { width: 100%; border-collapse: collapse; background: white; }
          .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #999; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="margin: 0;">${escapeHtml(TYPE_LABELS[type])}</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">New inquiry from Star Universal website</p>
          </div>
          <div class="content">
            <table>
              ${fieldRows}
            </table>
            <div class="footer">
              <p>This email was sent from the Star Universal contact form.</p>
              <p>Submitted at: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
};

// Helper function to format plain text email
const formatEmailText = (data, type) => {
  const textContent = getEmailFields(data, type)
    .map(field => `${field.label}: ${field.value}`)
    .join('\n');

  return `${TYPE_LABELS[type]}\n\nNew inquiry from Star Universal website\n\n${textContent}\n\nSubmitted at: ${new Date().toLocaleString()}\n\nThis email was sent from the Star Universal contact form.`;
};

async function handleContactSubmission(type, req, res) {
  const config = CONTACT_CONFIG[type];
  const body = req.body || {};
  const requestId = `${config.logPrefix}-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] [${requestId}] 📧 ${config.displayName} contact form received:`, {
    name: body.name,
    email: body.email,
    phone: body.phone,
    ip: req.ip || req.connection?.remoteAddress,
    userAgent: req.get('user-agent'),
  });

  try {
    const missing = {};
    for (const field of config.requiredFields) {
      if (!String(body[field] ?? '').trim()) {
        missing[field] = true;
      }
    }

    if (Object.keys(missing).length > 0) {
      console.error(`[${timestamp}] [${requestId}] ❌ Validation failed - missing required fields:`, { missing });
      return res.status(400).json({ error: 'Missing required fields' });
    }

    console.log(`[${timestamp}] [${requestId}] ✅ Validation passed, preparing email...`);

    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    if (!process.env.RECIPIENT_EMAIL) {
      throw new Error('RECIPIENT_EMAIL environment variable is not set');
    }

    console.log(`[${timestamp}] [${requestId}] 📤 Sending email via Resend...`);

    const subject = `${config.subjectPrefix} from ${body.name}`;
    const emailResult = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Star Universal <onboarding@resend.dev>',
      to: [process.env.RECIPIENT_EMAIL],
      replyTo: body.email,
      subject,
      html: formatEmailHTML(body, type),
      text: formatEmailText(body, type),
    });

    console.log(`[${timestamp}] [${requestId}] 📧 Resend API Response:`, JSON.stringify(emailResult, null, 2));

    if (emailResult.error) {
      console.error(`[${timestamp}] [${requestId}] ❌ Resend API Error:`, emailResult.error);
      throw new Error(`Resend API Error: ${JSON.stringify(emailResult.error)}`);
    }

    const emailId = emailResult.data?.id || emailResult.id || 'unknown';
    console.log(`[${timestamp}] [${requestId}] ✅ Email sent successfully:`, {
      emailId,
      recipient: process.env.RECIPIENT_EMAIL,
      subject,
      from: process.env.FROM_EMAIL || 'Star Universal <onboarding@resend.dev>',
    });

    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    const errorTimestamp = new Date().toISOString();
    console.error(`[${errorTimestamp}] [${requestId}] ❌ ERROR - ${config.displayName} contact form failed:`, {
      errorType: error.constructor.name,
      errorMessage: error.message,
      errorCode: error.code,
      stack: error.stack,
      requestData: {
        name: body.name,
        email: body.email,
      },
      environment: {
        hasResendKey: !!process.env.RESEND_API_KEY,
        hasRecipientEmail: !!process.env.RECIPIENT_EMAIL,
        nodeEnv: process.env.NODE_ENV,
      },
    });

    return res.status(500).json({ error: 'Failed to send email' });
  }
}

app.post('/api/contact/event', (req, res) => handleContactSubmission('event', req, res));
app.post('/api/contact/foundation', (req, res) => handleContactSubmission('foundation', req, res));
app.post('/api/contact/travel', (req, res) => handleContactSubmission('travel', req, res));
app.post('/api/contact/school', (req, res) => handleContactSubmission('school', req, res));

// Root endpoint - Show server status
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Star Universal API Server</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          padding: 20px;
        }
        .container {
          text-align: center;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          max-width: 600px;
          width: 100%;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }
        .status {
          display: inline-block;
          background: #4ade80;
          color: white;
          padding: 10px 20px;
          border-radius: 50px;
          font-weight: 600;
          margin: 20px 0;
          box-shadow: 0 4px 15px rgba(74, 222, 128, 0.3);
        }
        .info {
          margin-top: 30px;
          line-height: 1.8;
          opacity: 0.9;
        }
        .endpoints {
          margin-top: 30px;
          text-align: left;
          background: rgba(255, 255, 255, 0.1);
          padding: 20px;
          border-radius: 10px;
        }
        .endpoints h3 {
          margin-bottom: 15px;
          text-align: center;
        }
        .endpoint {
          margin: 10px 0;
          padding: 10px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 5px;
          font-family: 'Courier New', monospace;
        }
        .emoji {
          font-size: 3rem;
          margin-bottom: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="emoji">🚀</div>
        <h1>Star Universal API Server</h1>
        <div class="status">✅ Server is Running</div>
        <div class="info">
          <p><strong>Status:</strong> Online and Ready</p>
          <p><strong>Port:</strong> ${PORT}</p>
          <p><strong>Environment:</strong> ${process.env.NODE_ENV || 'production'}</p>
        </div>
        <div class="endpoints">
          <h3>Available Endpoints</h3>
          <div class="endpoint">GET /api/health - Health check</div>
          <div class="endpoint">POST /api/contact/event - Event contact form</div>
          <div class="endpoint">POST /api/contact/foundation - Foundation contact form</div>
          <div class="endpoint">POST /api/contact/travel - Travel contact form</div>
          <div class="endpoint">POST /api/contact/school - School admission enquiry form</div>
        </div>
        <div class="info" style="margin-top: 30px; font-size: 0.9rem; opacity: 0.7;">
          <p>Server deployed</p>
          <p>Last updated: ${new Date().toLocaleString()}</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'production'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Email service ready`);
  console.log(`🌐 Server URL: http://localhost:${PORT}`);
});


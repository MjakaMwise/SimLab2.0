import { EMAIL_CONFIG, FormType } from '../config/email';

interface EmailData {
  formType: FormType;
  userName: string;
  userEmail: string;
  userPhone?: string;
  organization?: string;
  fields: Record<string, any>;
  priority?: 'high' | 'normal' | 'low';
  metadata?: {
    timestamp: string;
    userAgent?: string;
    ip?: string;
    source?: string;
  };
}

export function generateEmailSubject(data: EmailData): string {
  const date = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const identifier = data.organization || data.userName;
  const formType = EMAIL_CONFIG.formTypes[data.formType];

  return `[SimLab] ${formType} - ${identifier} - ${date}`;
}

export function generateAdminEmailHTML(data: EmailData): string {
  const priorityBadge = data.priority === 'high'
    ? '<span style="display: inline-block; padding: 4px 12px; background: #EF4444; color: white; border-radius: 4px; font-weight: bold; font-size: 12px; margin-left: 8px;">URGENT</span>'
    : '';

  const formTypeLabel = EMAIL_CONFIG.formTypes[data.formType];

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${formTypeLabel}</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #F5F9FC;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F9FC; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #003052 0%, #00A9E0 100%); padding: 30px 40px; text-align: center;">
              <h1 style="margin: 0; color: white; font-size: 28px; font-weight: bold;">SimLab Kenya</h1>
              <p style="margin: 8px 0 0 0; color: #E0F2FE; font-size: 14px;">Science in Motion</p>
            </td>
          </tr>

          <!-- Form Type Badge -->
          <tr>
            <td style="padding: 24px 40px 0 40px;">
              <div style="display: inline-block; padding: 8px 16px; background: #E0F2FE; color: #003052; border-radius: 6px; font-weight: bold; font-size: 14px; text-transform: uppercase;">
                ${formTypeLabel}${priorityBadge}
              </div>
            </td>
          </tr>

          <!-- Contact Information -->
          <tr>
            <td style="padding: 24px 40px;">
              <h2 style="margin: 0 0 16px 0; color: #003052; font-size: 20px; font-weight: bold; border-bottom: 2px solid #00A9E0; padding-bottom: 8px;">
                Contact Information
              </h2>

              <table width="100%" cellpadding="8" cellspacing="0">
                <tr>
                  <td width="140" style="color: #003052; font-weight: bold; vertical-align: top;">Full Name:</td>
                  <td style="color: #333;">${data.userName}</td>
                </tr>
                <tr>
                  <td style="color: #003052; font-weight: bold; vertical-align: top;">Email:</td>
                  <td><a href="mailto:${data.userEmail}" style="color: #00A9E0; text-decoration: none;">${data.userEmail}</a></td>
                </tr>
                ${data.userPhone ? `
                <tr>
                  <td style="color: #003052; font-weight: bold; vertical-align: top;">Phone:</td>
                  <td><a href="tel:${data.userPhone}" style="color: #00A9E0; text-decoration: none;">${data.userPhone}</a></td>
                </tr>
                ` : ''}
                ${data.organization ? `
                <tr>
                  <td style="color: #003052; font-weight: bold; vertical-align: top;">Organization:</td>
                  <td style="color: #333;">${data.organization}</td>
                </tr>
                ` : ''}
              </table>
            </td>
          </tr>

          <!-- Submission Details -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <h2 style="margin: 0 0 16px 0; color: #003052; font-size: 20px; font-weight: bold; border-bottom: 2px solid #00A9E0; padding-bottom: 8px;">
                Submission Details
              </h2>

              <table width="100%" cellpadding="8" cellspacing="0">
                ${Object.entries(data.fields).map(([key, value]) => `
                  <tr>
                    <td width="140" style="color: #003052; font-weight: bold; vertical-align: top;">${formatFieldName(key)}:</td>
                    <td style="color: #333;">${formatFieldValue(value)}</td>
                  </tr>
                `).join('')}
              </table>
            </td>
          </tr>

          <!-- Metadata -->
          ${data.metadata ? `
          <tr>
            <td style="padding: 24px 40px; background: #F5F9FC;">
              <h3 style="margin: 0 0 12px 0; color: #666; font-size: 14px; text-transform: uppercase;">Submission Info</h3>
              <p style="margin: 4px 0; color: #666; font-size: 13px;">
                <strong>Time:</strong> ${data.metadata.timestamp}
              </p>
              ${data.metadata.source ? `
              <p style="margin: 4px 0; color: #666; font-size: 13px;">
                <strong>Source:</strong> ${data.metadata.source}
              </p>
              ` : ''}
            </td>
          </tr>
          ` : ''}

          <!-- Footer Actions -->
          <tr>
            <td style="padding: 24px 40px; text-align: center; background: #003052;">
              <a href="mailto:${data.userEmail}" style="display: inline-block; padding: 12px 32px; background: #00A9E0; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 8px;">
                Reply to ${data.userName.split(' ')[0]}
              </a>
            </td>
          </tr>

        </table>

        <!-- Footer Text -->
        <p style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
          This email was generated from a form submission on SimLab Kenya website
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export function generateUserConfirmationEmail(data: EmailData, referenceNumber: string): string {
  const formTypeLabel = EMAIL_CONFIG.formTypes[data.formType];

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Submission Confirmed</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #F5F9FC;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F9FC; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #003052 0%, #00A9E0 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: white; font-size: 32px; font-weight: bold;">Thank You!</h1>
              <p style="margin: 12px 0 0 0; color: #E0F2FE; font-size: 16px;">Your submission has been received</p>
            </td>
          </tr>

          <!-- Success Icon -->
          <tr>
            <td style="padding: 40px; text-align: center;">
              <div style="width: 80px; height: 80px; margin: 0 auto; background: #10B981; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 48px; color: white;">✓</span>
              </div>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 0 40px 32px 40px; text-align: center;">
              <h2 style="margin: 0 0 16px 0; color: #003052; font-size: 24px;">Hi ${data.userName.split(' ')[0]},</h2>
              <p style="margin: 0 0 16px 0; color: #333; font-size: 16px; line-height: 1.6;">
                We've received your ${formTypeLabel.toLowerCase()} and will get back to you within ${EMAIL_CONFIG.responseTime}.
              </p>
            </td>
          </tr>

          <!-- Reference Number -->
          <tr>
            <td style="padding: 0 40px 32px 40px;">
              <div style="background: #FFF9E6; border: 2px solid #F59E0B; border-radius: 8px; padding: 20px; text-align: center;">
                <p style="margin: 0 0 8px 0; color: #92400E; font-size: 14px; font-weight: bold;">REFERENCE NUMBER</p>
                <p style="margin: 0; font-family: monospace; font-size: 20px; color: #003052; font-weight: bold;">${referenceNumber}</p>
              </div>
            </td>
          </tr>

          <!-- What's Next -->
          <tr>
            <td style="padding: 0 40px 32px 40px;">
              <h3 style="margin: 0 0 16px 0; color: #003052; font-size: 18px; font-weight: bold;">What happens next?</h3>
              <ul style="margin: 0; padding-left: 20px; color: #666; line-height: 1.8;">
                <li>Our team will review your submission</li>
                <li>We'll contact you within ${EMAIL_CONFIG.responseTime}</li>
                <li>Keep this reference number for your records</li>
              </ul>
            </td>
          </tr>

          <!-- Contact Box -->
          <tr>
            <td style="padding: 0 40px 32px 40px;">
              <div style="background: #E0F2FE; border-radius: 8px; padding: 24px; text-align: center;">
                <p style="margin: 0 0 12px 0; color: #003052; font-weight: bold; font-size: 16px;">Need immediate assistance?</p>
                <p style="margin: 0 0 4px 0; color: #333;">Call us at</p>
                <a href="tel:${EMAIL_CONFIG.contactPhone}" style="display: inline-block; padding: 12px 24px; background: #00A9E0; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; margin-top: 8px;">
                  ${EMAIL_CONFIG.contactPhone}
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 32px 40px; text-align: center; background: #F5F9FC; border-top: 1px solid #E5E7EB;">
              <p style="margin: 0 0 8px 0; color: #333; font-size: 16px; font-weight: bold;">SimLab Kenya</p>
              <p style="margin: 0 0 4px 0; color: #666; font-size: 14px;">Science in Motion</p>
              <p style="margin: 0; color: #999; font-size: 12px;">
                I.O.Me001 Social Innovation Center, Kizingo, Mombasa
              </p>
              <div style="margin-top: 16px;">
                <a href="mailto:${EMAIL_CONFIG.adminEmail}" style="color: #00A9E0; text-decoration: none; margin: 0 8px;">Email</a>
                <span style="color: #CCC;">|</span>
                <a href="tel:${EMAIL_CONFIG.contactPhone}" style="color: #00A9E0; text-decoration: none; margin: 0 8px;">Call</a>
                <span style="color: #CCC;">|</span>
                <a href="https://simlabkenya.com" style="color: #00A9E0; text-decoration: none; margin: 0 8px;">Website</a>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function formatFieldName(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .trim();
}

function formatFieldValue(value: any): string {
  if (value === null || value === undefined) return 'N/A';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'object') return JSON.stringify(value, null, 2);
  return String(value);
}

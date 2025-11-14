import { createClient } from '@supabase/supabase-js';
import emailjs from '@emailjs/browser';
import { EMAIL_CONFIG, FormType } from '../config/email';
import { generateEmailSubject } from './emailTemplates';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

emailjs.init(EMAIL_CONFIG.emailJS.publicKey || '');

interface FormSubmission {
  formType: FormType;
  userName: string;
  userEmail: string;
  userPhone?: string;
  organization?: string;
  fields: Record<string, any>;
  priority?: 'high' | 'normal' | 'low';
}

interface SubmissionResult {
  success: boolean;
  referenceNumber?: string;
  error?: string;
}

export async function submitForm(data: FormSubmission): Promise<SubmissionResult> {
  try {
    const referenceNumber = generateReferenceNumber();
    const timestamp = new Date().toLocaleString('en-GB', {
      dateStyle: 'full',
      timeStyle: 'long',
      timeZone: 'Africa/Nairobi',
    });

    const emailData = {
      ...data,
      metadata: {
        timestamp,
        source: window.location.pathname,
        userAgent: navigator.userAgent,
      },
    };

    const submissionRecord = {
      reference_number: referenceNumber,
      form_type: data.formType,
      user_name: data.userName,
      user_email: data.userEmail,
      user_phone: data.userPhone,
      organization: data.organization,
      form_data: data.fields,
      priority: data.priority || 'normal',
      status: 'pending',
      created_at: new Date().toISOString(),
      metadata: emailData.metadata,
    };

    const { error: dbError } = await supabase
      .from('form_submissions')
      .insert(submissionRecord);

    if (dbError) {
      console.error('Database error:', dbError);
    }

    await sendEmailViaEmailJS(emailData, referenceNumber);

    try {
      localStorage.setItem(`submission_${referenceNumber}`, JSON.stringify({
        ...submissionRecord,
        savedAt: Date.now(),
      }));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }

    return {
      success: true,
      referenceNumber,
    };

  } catch (error) {
    console.error('Form submission error:', error);

    const fallbackRef = generateReferenceNumber();
    try {
      localStorage.setItem(`failed_submission_${fallbackRef}`, JSON.stringify({
        ...data,
        savedAt: Date.now(),
        error: error instanceof Error ? error.message : 'Unknown error',
      }));
    } catch (e) {
      console.warn('Could not save failed submission:', e);
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred. Please try again or call us directly.',
    };
  }
}

async function sendEmailViaEmailJS(emailData: any, referenceNumber: string): Promise<void> {
  const subject = generateEmailSubject(emailData);
  const formType = EMAIL_CONFIG.formTypes[emailData.formType];

  const fieldsText = Object.entries(emailData.fields)
    .map(([key, value]) => {
      const label = formatFieldName(key);
      const formattedValue = formatFieldValue(value);
      return `${label}: ${formattedValue}`;
    })
    .join('\n');

  const templateParams = {
    to_email: EMAIL_CONFIG.adminEmail,
    subject: subject,
    form_type: formType,
    user_name: emailData.userName,
    user_email: emailData.userEmail,
    user_phone: emailData.userPhone || 'Not provided',
    organization: emailData.organization || 'Not provided',
    reference_number: referenceNumber,
    timestamp: emailData.metadata.timestamp,
    source_page: emailData.metadata.source,
    form_fields: fieldsText,
    priority: emailData.priority || 'normal',
    reply_to: emailData.userEmail,
  };

  try {
    await emailjs.send(
      EMAIL_CONFIG.emailJS.serviceId || '',
      EMAIL_CONFIG.emailJS.templateId || '',
      templateParams
    );

    const userConfirmationParams = {
      to_email: emailData.userEmail,
      user_name: emailData.userName.split(' ')[0],
      form_type: formType,
      reference_number: referenceNumber,
      response_time: EMAIL_CONFIG.responseTime,
      contact_phone: EMAIL_CONFIG.contactPhone,
      admin_email: EMAIL_CONFIG.adminEmail,
    };

    await emailjs.send(
      EMAIL_CONFIG.emailJS.serviceId || '',
      EMAIL_CONFIG.emailJS.templateId || '',
      userConfirmationParams
    );

  } catch (error) {
    console.error('EmailJS error:', error);
    throw new Error('Failed to send email notification');
  }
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
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function generateReferenceNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SL-${timestamp}-${random}`;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateKenyanPhone(phone: string): boolean {
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  const kenyanPhoneRegex = /^(\+254|254|0)(7|1)\d{8}$/;
  return kenyanPhoneRegex.test(cleanPhone);
}

export function formatKenyanPhone(phone: string): string {
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');

  if (cleanPhone.startsWith('0')) {
    return '+254' + cleanPhone.substring(1);
  }

  if (cleanPhone.startsWith('254')) {
    return '+' + cleanPhone;
  }

  if (cleanPhone.startsWith('+254')) {
    return cleanPhone;
  }

  if (cleanPhone.length === 9) {
    return '+254' + cleanPhone;
  }

  return cleanPhone;
}

export async function getSubmissionByReference(referenceNumber: string) {
  const { data, error } = await supabase
    .from('form_submissions')
    .select('*')
    .eq('reference_number', referenceNumber)
    .maybeSingle();

  if (error) {
    const localData = localStorage.getItem(`submission_${referenceNumber}`);
    if (localData) {
      return JSON.parse(localData);
    }
    throw error;
  }

  return data;
}

export function clearOldLocalSubmissions(daysOld: number = 7) {
  try {
    const cutoffTime = Date.now() - (daysOld * 24 * 60 * 60 * 1000);

    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('submission_') || key.startsWith('failed_submission_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key) || '{}');
          if (data.savedAt && data.savedAt < cutoffTime) {
            localStorage.removeItem(key);
          }
        } catch (e) {
          console.warn(`Could not parse ${key}:`, e);
        }
      }
    });
  } catch (e) {
    console.warn('Could not clear old submissions:', e);
  }
}

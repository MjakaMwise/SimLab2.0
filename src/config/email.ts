export const EMAIL_CONFIG = {
  adminEmail: import.meta.env.VITE_ADMIN_EMAIL || 'marshallisraelomingo@gmail.com',
  ccEmails: [] as string[],
  bccEmails: [] as string[],
  replyToEmail: 'noreply@simlabkenya.com',

  emailJS: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  },

  formTypes: {
    CONTACT: 'General Contact',
    SERVICE_ENROLLMENT: 'Service Enrollment',
    HOLIDAY_PROGRAM: 'Holiday Program Registration',
    SCHOOL_PARTNERSHIP: 'School Partnership Inquiry',
    SCIENCE_FAIR: 'Science Fair Mentorship',
    EQUIPMENT_RENTAL: 'Equipment Rental',
    SHOP_INQUIRY: 'STEM Shop Inquiry',
    NEWSLETTER: 'Newsletter Subscription',
    BUNDLE_BUILDER: 'Custom Bundle Request',
  },

  priorities: {
    HIGH: 'high',
    NORMAL: 'normal',
    LOW: 'low',
  },

  responseTime: '24 hours',
  contactPhone: '+254 797 981 504',
};

export type FormType = keyof typeof EMAIL_CONFIG.formTypes;
export type Priority = keyof typeof EMAIL_CONFIG.priorities;

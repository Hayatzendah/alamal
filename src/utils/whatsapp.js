/**
 * Generate WhatsApp URL with pre-filled message
 * @param {string} phone - Phone number in international format (e.g., '201006009494')
 * @param {string} message - Pre-filled message in Arabic
 * @returns {string} WhatsApp URL
 */
export const generateWhatsAppURL = (phone, message) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
};

/**
 * Generate message for general inquiry
 */
export const getInquiryMessage = () => {
  return 'مرحباً، أرغب في الاستفسار عن خدماتكم.';
};

/**
 * Generate message for quote request
 * @param {Object} formData - Form data with name, service, details
 */
export const getQuoteMessage = (formData) => {
  const { name, phone, email, service, message } = formData;
  return `مرحباً، أنا ${name}

أرغب في الحصول على عرض سعر للخدمة التالية:
الخدمة: ${service || 'غير محددة'}

التفاصيل:
${message}

بيانات التواصل:
الهاتف: ${phone}
${email ? `البريد الإلكتروني: ${email}` : ''}

شكراً لكم.`;
};

/**
 * Generate message for RFQ (Request for Quote)
 * @param {Object} rfqData - RFQ form data
 */
export const getRFQMessage = (rfqData) => {
  const {
    name,
    company,
    phone,
    email,
    service,
    projectDetails,
  } = rfqData;

  return `طلب عرض سعر - Request for Quote

الاسم: ${name}
${company ? `الشركة: ${company}` : ''}
الهاتف: ${phone}
${email ? `البريد الإلكتروني: ${email}` : ''}

الخدمة المطلوبة: ${service || 'غير محددة'}

تفاصيل المشروع:
${projectDetails}

في انتظار ردكم. شكراً.`;
};

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');

  // Egyptian mobile: 01xxxxxxxxx
  if (cleaned.length === 11 && cleaned.startsWith('01')) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }

  // Landline
  if (cleaned.length >= 9) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  return phone;
};

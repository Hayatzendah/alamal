import { useState } from 'react';
import { generateWhatsAppURL, getQuoteMessage } from '@utils/whatsapp';
import { CONTACT_INFO } from '@data/contact';
import Button from './Button';
const ContactForm = ({ servicePreselected = null, onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: servicePreselected || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'الرجاء إدخال الاسم';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'الرجاء إدخال رقم الهاتف';
    } else if (!/^[0-9]{11}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'رقم الهاتف غير صحيح';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'الرجاء إدخال رسالتك';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://formspree.io/f/xaqyoknl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || 'غير محدد',
          service: formData.service || 'غير محدد',
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: servicePreselected || '',
          message: '',
        });
        if (onSubmitSuccess) {
          onSubmitSuccess();
        }
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-6" style={{ overflow: 'visible' }}>
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          الاسم *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white text-gray-900`}
          placeholder="أدخل اسمك الكامل"
          style={{ color: '#111827' }}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>
      {/* Phone Field */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          رقم الهاتف *
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white text-gray-900`}
          placeholder="01xxxxxxxxx"
          style={{ color: '#111827' }}
        />
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
      </div>
      {/* Email Field (Optional) */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          البريد الإلكتروني
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white text-gray-900`}
          placeholder="email@example.com"
          style={{ color: '#111827' }}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>
      {/* Service Selection */}
      {!servicePreselected && (
        <div className="relative z-50" style={{ overflow: 'visible' }}>
          <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
            الخدمة المطلوبة
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white text-gray-900 cursor-pointer"
            style={{ color: '#111827', zIndex: 50 }}
            onFocus={(e) => e.target.style.zIndex = '100'}
            onBlur={(e) => e.target.style.zIndex = '50'}
          >
            <option value="" style={{ color: '#111827' }}>اختر الخدمة</option>
            <option value="تقطيع بفيبر ليزر ألواح" style={{ color: '#111827' }}>تقطيع بفيبر ليزر ألواح</option>
            <option value="تقطيع بفيبر ليزر مواسير وعلب" style={{ color: '#111827' }}>تقطيع بفيبر ليزر مواسير وعلب</option>
            <option value="تصميم كافة تصميمات الشيت ميتال" style={{ color: '#111827' }}>تصميم كافة تصميمات الشيت ميتال</option>
            <option value="ثني حتى ٨ مم حديد" style={{ color: '#111827' }}>ثني حتى ٨ مم حديد</option>
            <option value="تصنيع خزانات السوائل" style={{ color: '#111827' }}>تصنيع خزانات السوائل</option>
            <option value="تصنيع الهندريلات" style={{ color: '#111827' }}>تصنيع الهندريلات</option>
            <option value="تصنيع سلالم صناعية" style={{ color: '#111827' }}>تصنيع سلالم صناعية</option>
            <option value="أعمال إنشائية" style={{ color: '#111827' }}>أعمال إنشائية</option>
            <option value="السندرة الصناعية" style={{ color: '#111827' }}>السندرة الصناعية</option>
            <option value="تصنيع الفواصل الأرضية" style={{ color: '#111827' }}>تصنيع الفواصل الأرضية</option>
          </select>
        </div>
      )}
      {/* Message Field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          الرسالة *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          className={`w-full px-4 py-3 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition resize-none bg-white text-gray-900`}
          placeholder="اكتب تفاصيل مشروعك أو استفسارك هنا..."
          style={{ color: '#111827' }}
        />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      {/* Submit Status */}
      {submitStatus === 'success' && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-center">
          <p className="font-medium">✓ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-center">
          <p className="font-medium">حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.</p>
        </div>
      )}

      {/* Submit Button */}
      <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
      </Button>
    </form>
  );
};

export default ContactForm;

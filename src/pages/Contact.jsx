import { useState } from 'react';
import SEO from '@components/common/SEO';
import { seoData } from '@data/seo';
import { CONTACT_INFO } from '@data/contact';
import { formatPhoneNumber, getRFQMessage, generateWhatsAppURL } from '@utils/whatsapp';
import Card from '@components/common/Card';
import Button from '@components/common/Button';

const Contact = () => {
  const seo = seoData.contact;
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: '',
    projectDetails: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'الرجاء إدخال الاسم';
    if (!formData.phone.trim()) newErrors.phone = 'الرجاء إدخال رقم الهاتف';
    else if (!/^[0-9]{11}$/.test(formData.phone.replace(/\s/g, '')))
      newErrors.phone = 'رقم الهاتف غير صحيح';
    if (!formData.projectDetails.trim())
      newErrors.projectDetails = 'الرجاء إدخال تفاصيل المشروع';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message = getRFQMessage(formData);
    const whatsappURL = generateWhatsAppURL(CONTACT_INFO.whatsapp, message);
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        url={seo.url}
      />

      {/* Hero */}
      <section className="bg-industrial-800 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-xl">نحن هنا للإجابة على استفساراتك ومساعدتك</p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-bold text-lg mb-2">هاتف المصنع</h3>
              <a
                href={`tel:${CONTACT_INFO.phones.factoryDigits}`}
                className="text-primary-600 hover:text-primary-700 number-ar"
                dir="ltr"
              >
                {formatPhoneNumber(CONTACT_INFO.phones.factory)}
              </a>
            </Card>

            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-bold text-lg mb-2">واتساب / موبايل</h3>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                className="text-primary-600 hover:text-primary-700 number-ar"
                dir="ltr"
              >
                {formatPhoneNumber(CONTACT_INFO.phones.mobile)}
              </a>
            </Card>

            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="font-bold text-lg mb-2">البريد الإلكتروني</h3>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-primary-600 hover:text-primary-700"
                dir="ltr"
              >
                {CONTACT_INFO.email}
              </a>
            </Card>

            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="font-bold text-lg mb-2">{CONTACT_INFO.management[0].name}</h3>
              <p className="text-sm text-gray-600 mb-2">{CONTACT_INFO.management[0].title}</p>
              <a
                href={`tel:${CONTACT_INFO.management[0].phoneDigits}`}
                className="text-primary-600 hover:text-primary-700 number-ar"
                dir="ltr"
              >
                {formatPhoneNumber(CONTACT_INFO.management[0].phone)}
              </a>
            </Card>
          </div>

          {/* RFQ Form */}
          <div id="rfq" className="max-w-3xl mx-auto scroll-mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              طلب عرض سعر
            </h2>
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      } rounded-lg focus:ring-2 focus:ring-primary-500`}
                      placeholder="أدخل اسمك"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الشركة
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="اسم الشركة (اختياري)"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      } rounded-lg focus:ring-2 focus:ring-primary-500`}
                      placeholder="01xxxxxxxxx"
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الخدمة المطلوبة
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">اختر الخدمة</option>
                    <option>تقطيع بفيبر ليزر ألواح</option>
                    <option>تقطيع بفيبر ليزر مواسير وعلب</option>
                    <option>تصميم كافة تصميمات الشيت ميتال</option>
                    <option>ثني حتى ٨ مم حديد</option>
                    <option>تصنيع خزانات السوائل</option>
                    <option>تصنيع الهندريلات</option>
                    <option>تصنيع سلالم صناعية</option>
                    <option>أعمال إنشائية</option>
                    <option>السندرة الصناعية</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تفاصيل المشروع *
                  </label>
                  <textarea
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleChange}
                    rows="5"
                    className={`w-full px-4 py-3 border ${
                      errors.projectDetails ? 'border-red-500' : 'border-gray-300'
                    } rounded-lg resize-none focus:ring-2 focus:ring-primary-500`}
                    placeholder="اكتب تفاصيل مشروعك هنا..."
                  />
                  {errors.projectDetails && (
                    <p className="mt-1 text-sm text-red-600">{errors.projectDetails}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" variant="primary" className="flex-1">
                    إرسال عبر واتساب
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      window.location.href = `mailto:${CONTACT_INFO.email}?subject=طلب عرض سعر&body=${encodeURIComponent(
                        getRFQMessage(formData)
                      )}`;
                    }}
                  >
                    إرسال عبر البريد
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          {/* Map & Hours */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <Card className="p-8">
              <div className="text-4xl mb-4 text-center">📍</div>
              <h3 className="text-xl font-bold mb-4 text-center">العنوان</h3>
              <p className="text-gray-600 text-center">{CONTACT_INFO.address.full}</p>
            </Card>

            <Card className="p-8">
              <div className="text-4xl mb-4 text-center">🕐</div>
              <h3 className="text-xl font-bold mb-4 text-center">ساعات العمل</h3>
              <p className="text-gray-600 text-center mb-2">{CONTACT_INFO.hours.weekdays}</p>
              <p className="text-gray-600 text-center">{CONTACT_INFO.hours.friday}</p>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

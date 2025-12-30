import { useNavigate } from 'react-router-dom';
import SEO from '@components/common/SEO';
import { seoData } from '@data/seo';
import { SERVICES } from '@data/services';
import Button from '@components/common/Button';
import Card from '@components/common/Card';

const Services = () => {
  const seo = seoData.services;
  const navigate = useNavigate();

  const handleServiceClick = (service) => {
    navigate(`/services/${service.id}`);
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
      <section
        className="hero-overlay relative h-96 flex items-center"
        style={{
          backgroundImage: 'url(/image/service/service-01-hero-[service]-banner.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-custom relative z-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white">الخدمات</h1>
          <p className="text-xl text-white/90 mt-4">
            خدمات قص وتشكيل وتصنيع معدني متكاملة
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدماتنا المتكاملة
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نقدم مجموعة شاملة من خدمات التصنيع المعدني بأعلى معايير الجودة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(3).map((service) => {
              // صور الخدمات
              const serviceImage = service.id <= 10 ? `/images/services/service${service.id}.jpeg` : null;

              return (
                <Card key={service.id} className="p-0 overflow-hidden">
                  {serviceImage && (
                    <div className="relative w-full h-[512px] md:h-[640px]">
                      <img
                        src={serviceImage}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{service.shortDescription}</p>
                    <Button onClick={() => handleServiceClick(service)} variant="primary" size="sm">
                      تفاصيل
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>


      {/* Capabilities */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                قدراتنا الفنية
              </h2>
              <ul className="space-y-3">
                {[
                  'قص ألواح بفيبر ليزر',
                  'قص مواسير وعلب',
                  'تصميم شيت ميتال',
                  'ثني حتى ٨ مم',
                  'تصنيع منتجات مخصصة',
                ].map((capability, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary-600 mt-1">✓</span>
                    <span className="text-gray-700 text-lg">{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="/image/service/service-02-[service]-closeup-detail.jpg"
                alt="قدراتنا الفنية"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            أسئلة شائعة
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'ما الملفات المطلوبة للتسعير؟',
                a: 'نحتاج ملفات DXF أو DWG للقطع المراد تصنيعها مع تحديد نوع المعدن والسماكة.',
              },
              {
                q: 'هل يمكن تنفيذ التصميم من البداية؟',
                a: 'نعم، لدينا مكتب فني يمكنه إعداد التصميمات الهندسية الكاملة.',
              },
              {
                q: 'هل يوجد حد أدنى للكمية؟',
                a: 'نتعامل مع جميع الكميات من القطعة الواحدة حتى الإنتاج بالجملة.',
              },
              {
                q: 'ما مدة التنفيذ؟',
                a: 'تعتمد على حجم وتعقيد المشروع، وعادة ما تتراوح بين أسبوع إلى ثلاثة أسابيع.',
              },
            ].map((faq, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-industrial-800 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">اطلب عرض سعر الآن</h2>
          <p className="text-xl mb-8">فريقنا جاهز لخدمتك والرد على استفساراتك</p>
          <Button href="/contact#rfq" variant="primary" size="lg">
            تواصل معنا
          </Button>
        </div>
      </section>
    </>
  );
};

export default Services;

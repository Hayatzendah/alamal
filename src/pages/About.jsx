import SEO from '@components/common/SEO';
import { seoData } from '@data/seo';
import { CONTACT_INFO } from '@data/contact';
import Button from '@components/common/Button';
import Card from '@components/common/Card';

const About = () => {
  const seo = seoData.about;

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
          backgroundImage: 'url(/image/about/about-01-hero-factory-wide.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-custom relative z-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white">من نحن</h1>
          <p className="text-xl text-white/90 mt-4">الأمل للتصنيع المعدني</p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                خبرة وتنفيذ صناعي
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                الأمل مصنع متخصص في أعمال الشيت ميتال وقص الفايبر ليزر والتصنيع المعدني.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                نقدم حلول تصنيع تخدم قطاعات متعددة مع التزام بالجودة والدقة في كل مشروع نعمل
                عليه.
              </p>
            </div>
            <div>
              <img
                src="/image/about/about-02-about-factory-activity.jpg"
                alt="نشاط المصنع"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            شاهد أعمالنا
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full rounded-xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
              <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                controls
                preload="metadata"
              >
                <source src="/video.mp4" type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            الإدارة
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {CONTACT_INFO.management.map((manager, idx) => (
              <Card key={idx} className="p-8 text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{manager.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{manager.title}</p>
                {manager.phone && (
                  <a
                    href={`tel:${manager.phoneDigits}`}
                    className="text-gray-600 hover:text-primary-600 number-ar"
                    dir="ltr"
                  >
                    {manager.phone}
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            قيمنا
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['الجودة', 'الدقة', 'الالتزام بالمواعيد', 'السلامة'].map((value, idx) => (
              <Card key={idx} className="p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary-600">✓</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{value}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            سير العمل
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-6 gap-4">
              {[
                'استلام المتطلبات',
                'مراجعة فنية',
                'تسعير',
                'تنفيذ',
                'فحص',
                'تسليم',
              ].map((step, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                    {idx + 1}
                  </div>
                  <p className="text-sm font-medium text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-industrial-800 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            احصل على عرض سعر سريع لمشروعك
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            تواصل معنا
          </Button>
        </div>
      </section>
    </>
  );
};

export default About;

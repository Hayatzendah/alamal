import { useRef, useEffect, useState } from 'react';
import SEO from '@components/common/SEO';
import { seoData, structuredData } from '@data/seo';
import { SERVICES } from '@data/services';
import { CONTACT_INFO } from '@data/contact';
import Button from '@components/common/Button';
import Card from '@components/common/Card';
import ContactForm from '@components/common/ContactForm';

const Home = () => {
  const videoRef = useRef(null);
  const [posterImage, setPosterImage] = useState(null);
  const seo = seoData.home;

  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      
      const generatePoster = () => {
        video.currentTime = 2;
        
        video.addEventListener('seeked', function captureFrame() {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          const dataURL = canvas.toDataURL('image/jpeg');
          setPosterImage(dataURL);
          
          video.removeEventListener('seeked', captureFrame);
        }, { once: true });
      };
      
      video.addEventListener('loadedmetadata', generatePoster);
      
      return () => {
        video.removeEventListener('loadedmetadata', generatePoster);
      };
    }
  }, []);

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        url={seo.url}
        structuredData={structuredData.localBusiness}
      />

      {/* Hero Section */}
      <section
        className="hero-overlay relative h-screen min-h-[600px] flex items-center hero-zoom-animation"
        style={{
          backgroundImage: 'url(/image/home/home-02-hero-fiber-laser-banner.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-custom relative z-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              الأمل للتوريدات والمقولات
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              نقدم حلول تصنيع دقيقه للمباني الحديديه والهندريلات  والخزنات من تصميم الي التنفيذ والتسليم
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact#rfq" variant="primary" size="lg">
                اطلب عرض سعر
              </Button>
              <Button href={`https://wa.me/${CONTACT_INFO.whatsapp}`} variant="outline" size="lg">
                تواصل واتساب
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نخدم الشركات والمشروعات الصناعية بأعمال قص وتشكيل وتصنيع متكاملة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((service) => {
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
                    <Button href={`/services/${service.id}`} variant="outline" size="sm">
                      اعرف المزيد
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Button href="/services" variant="primary" size="lg">
              عرض جميع الخدمات
            </Button>
          </div>
        </div>
      </section>

      {/* Sheet Laser Highlight */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/image/home/home-04-highlight-sheet-laser.jpg"
                alt="تقطيع بفيبر ليزر للألواح"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                تقطيع بفيبر ليزر للألواح
              </h2>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">دقة عالية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">تشطيب نظيف</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">مناسب للإنتاج والكميات</span>
                </li>
              </ul>
              <Button href="/services" variant="primary">
                أرسل ملفك للتسعير
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tube Laser Highlight */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2">
              <img
                src="/image/home/home-05-highlight-tube-laser.jpg"
                alt="تقطيع بفيبر ليزر للمواسير"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
            <div className="md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                تقطيع بفيبر ليزر للمواسير والعلب
              </h2>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">حل مثالي للهياكل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">قص متكرر بدقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-1">✓</span>
                  <span className="text-gray-700">تجهيز سريع</span>
                </li>
              </ul>
              <Button href="/services" variant="primary">
                اطلب تسعير قص مواسير
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              تصنيع منتجات وحلول صناعية
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              'خزانات سوائل',
              'هندريلات',
              'سلالم صناعية',
              'جمالونات',
              'سندرة صناعية',
              'تصنيع حسب الطلب',
            ].map((solution, idx) => (
              <Card key={idx} className="p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏭</span>
                </div>
                <h3 className="font-bold text-gray-900">{solution}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ghenya Project Gallery */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              مشروع غنيا الاستوائية
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              صور من أحد مشاريعنا المنجزة - مشروع غنيا الاستوائية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              '/images/ghenya-project/image1.jfif',
              '/images/ghenya-project/image2.jfif',
              '/images/ghenya-project/image3.jfif',
              '/images/ghenya-project/image4.jfif',
            ].map((image, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <img
                  src={image}
                  alt={`مشروع غنيا الاستوائية - صورة ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              سابقة أعمالنا
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              تعرف على مشاريعنا المنجزة وخبراتنا في مجال التصنيع المعدني والتوريدات
            </p>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 md:p-12 shadow-lg">
              <div className="mb-6">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  ملف سابقة الأعمال
                </h3>
                <p className="text-gray-700 mb-6">
                  قم بتحميل ملف PDF لعرض تفاصيل مشاريعنا المنجزة وخبراتنا في مختلف المجالات
                </p>
              </div>
              <a 
                href="/profile.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-primary px-8 py-4 text-lg inline-flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                تحميل سابقة الأعمال
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-industrial-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              جاهز تبدأ؟ تواصل معنا الآن
            </h2>
            <p className="text-xl text-center mb-8">احصل على استشارة مجانية وعرض سعر لمشروعك</p>

            <div className="bg-white rounded-xl p-8" style={{ overflow: 'visible' }}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Company Video */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              فيديو تعريفي عن الشركة
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              تعرف على شركة الأمل للتوريدات والمقولات وقدراتنا في مجال التصنيع المعدني
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="relative w-full rounded-xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
              <video
                ref={videoRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                controls
                preload="metadata"
                poster={posterImage || undefined}
              >
                <source src="/video.mp4" type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

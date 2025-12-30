import { useParams, useNavigate } from 'react-router-dom';
import SEO from '@components/common/SEO';
import { SERVICES } from '@data/services';
import { CONTACT_INFO } from '@data/contact';
import Button from '@components/common/Button';
import Card from '@components/common/Card';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.id === parseInt(id));

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">الخدمة غير موجودة</h1>
          <Button onClick={() => navigate('/services')} variant="primary">
            العودة إلى الخدمات
          </Button>
        </div>
      </div>
    );
  }

  // فيديوهات خاصة بكل خدمة
  const serviceVideos = 
    service.id === 1 ? [
      '/videos/fiber-laser-sheet/video1.mp4',
      '/videos/fiber-laser-sheet/video2.mp4',
      '/videos/fiber-laser-sheet/video3.mp4',
      '/videos/fiber-laser-sheet/video4.mp4',
    ] : service.id === 2 ? [
      '/videos/fiber-laser-tube/video1.mp4',
      '/videos/fiber-laser-tube/video2.mp4',
      '/videos/fiber-laser-tube/video3.mp4',
    ] : service.id === 5 ? [
      '/videos/tanks/video1.mp4',
      '/videos/tanks/video2.mp4',
    ] : [];

  // صور خاصة بكل خدمة
  const serviceImages = 
    service.id === 3 ? [
      '/images/sheet-metal-design/image1.jfif',
      '/images/sheet-metal-design/image2.png',
      '/images/sheet-metal-design/image3.png',
      '/images/sheet-metal-design/image4.jfif',
      '/images/sheet-metal-design/image5.jfif',
      '/images/sheet-metal-design/image6.jfif',
      '/images/sheet-metal-design/image7.jfif',
      '/images/sheet-metal-design/image8.jfif',
      '/images/sheet-metal-design/image9.jfif',
      '/images/sheet-metal-design/image10.jfif',
      '/images/sheet-metal-design/image11.jfif',
      '/images/sheet-metal-design/image12.jfif',
      '/images/sheet-metal-design/image13.jfif',
      '/images/sheet-metal-design/image14.jfif',
      '/images/sheet-metal-design/image15.jfif',
      '/images/sheet-metal-design/image16.jfif',
      '/images/sheet-metal-design/image17.jfif',
      '/images/sheet-metal-design/image18.jfif',
      '/images/sheet-metal-design/image19.png',
    ] : service.id === 5 ? [
      '/images/tanks/image1.jfif',
      '/images/tanks/image2.jfif',
      '/images/tanks/image3.jfif',
      '/images/tanks/image4.jpeg',
      '/images/tanks/image5.jpeg',
      '/images/tanks/image6.jpeg',
      '/images/tanks/image7.jpeg',
      '/images/tanks/image8.jpeg',
      '/images/tanks/image9.jpeg',
      '/images/tanks/image10.jpeg',
    ] : service.id === 6 ? [
      '/images/handrails/image1.jpeg',
      '/images/handrails/image2.jpeg',
      '/images/handrails/image3.jpeg',
      '/images/handrails/image4.jpeg',
      '/images/handrails/image5.jpeg',
    ] : service.id === 9 ? [
      '/images/sandblasting/image1.jpeg',
      '/images/sandblasting/image2.jpeg',
      '/images/sandblasting/image3.jpeg',
      '/images/sandblasting/image4.jpeg',
      '/images/sandblasting/image5.jpeg',
      '/images/sandblasting/image6.jpeg',
      '/images/sandblasting/image7.jpeg',
    ] : service.id === 8 ? [
      '/images/structural-works/5c984be6-2ba0-457b-8ebf-8a25fd027d06.jfif',
      '/images/structural-works/2046c2a7-50cc-41e0-b976-5f759663c685.jfif',
      '/images/structural-works/4612bdbc-cef1-4bf7-a90a-f4bc2b03f13f.jfif',
      '/images/structural-works/377972c4-be8e-4cce-bbf8-5f679a2fd353.jfif',
      '/images/structural-works/426278c6-b2cd-4887-9379-65d64a3d978b.jfif',
      '/images/structural-works/a45f3a4b-b795-4726-ba9f-e58de01b7a69.jfif',
      '/images/structural-works/a438ecad-2a45-475e-a679-d3496511bac5.jfif',
      '/images/structural-works/ba28f7c6-1f24-4f6f-bc8d-dad9e80090ff.jfif',
      '/images/structural-works/cbeecea6-b224-4283-9403-7b4a8eeb84e3.jfif',
      '/images/structural-works/d14ab022-50c6-46e6-a23d-171d5b169ffb.jfif',
      '/images/structural-works/e6327bf1-5f2d-4839-835e-7534cd01c867.jfif',
      '/images/structural-works/ea7b5123-af67-49ec-82f4-0a759b9b4e36.jfif',
      '/images/structural-works/ef73d607-c961-4b39-9ec3-bc1855fbf76f.jfif',
      '/images/structural-works/ff0ba89c-19d4-43b0-b2af-0ef64cbc8d3d.jfif',
    ] : service.id === 10 ? [
      '/images/floor-separators/image1.jpeg',
      '/images/floor-separators/image2.jpeg',
      '/images/floor-separators/image3.jpeg',
      '/images/floor-separators/image4.jpeg',
      '/images/floor-separators/image5.jpeg',
      '/images/floor-separators/image6.jpeg',
      '/images/floor-separators/image7.jpeg',
      '/images/floor-separators/image8.jpeg',
      '/images/floor-separators/image9.jpeg',
      '/images/floor-separators/image10.jpeg',
      '/images/floor-separators/image11.jpeg',
      '/images/floor-separators/image12.jpeg',
      '/images/floor-separators/image13.jpeg',
      '/images/floor-separators/image14.jpeg',
      '/images/floor-separators/image15.jpeg',
      '/images/floor-separators/image16.jpeg',
      '/images/floor-separators/image17.jpeg',
    ] : [];

  const seo = {
    title: `${service.title} - الأمل للتصنيع المعدني`,
    description: service.fullDescription,
    keywords: `${service.title}, تصنيع معادن, الأمل`,
    url: `/services/${id}`,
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
      <section className="hero-overlay relative h-96 flex items-center">
        <div className="container-custom relative z-20">
          <button
            onClick={() => navigate('/services')}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            العودة إلى الخدمات
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-white">{service.title}</h1>
          <p className="text-xl text-white/90 mt-4">{service.shortDescription}</p>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">الوصف</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{service.fullDescription}</p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Features */}
              <Card className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">المميزات</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-primary-600 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Suitable For */}
              <Card className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">مناسب لـ</h3>
                <ul className="space-y-3">
                  {service.suitableFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-primary-600 mt-1">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      {serviceVideos.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              فيديوهات توضيحية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {serviceVideos.map((video, idx) => (
                <div key={idx} className="relative w-full rounded-xl overflow-hidden shadow-lg" style={{ paddingBottom: '56.25%' }}>
                  <video
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    controls
                    preload="metadata"
                  >
                    <source src={video} type="video/mp4" />
                    متصفحك لا يدعم تشغيل الفيديو.
                  </video>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Images Gallery Section */}
      {serviceImages.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              معرض الصور
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {serviceImages.map((image, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer group">
                  <img
                    src={image}
                    alt={`${service.title} - صورة ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-industrial-800 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز للبدء؟</h2>
          <p className="text-xl mb-8">تواصل معنا للحصول على عرض سعر واستشارة مجانية</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
                `مرحباً، أرغب في الاستفسار عن ${service.title}`
              )}`}
              variant="primary"
              size="lg"
            >
              واتساب الآن
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              اطلب عرض سعر
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;


export const seoData = {
  home: {
    title: 'الأمل - تصنيع الشيت ميتال وقص الفايبر ليزر',
    description: 'شركة الأمل للتصنيع المعدني متخصصة في قص وثني وتشكيل المعادن باستخدام أحدث تقنيات الليزر الفايبر. خدمات شاملة لجميع احتياجاتك الصناعية.',
    keywords: 'تصنيع معادن, قص ليزر, ثني معادن, تشكيل صاج, ليزر فايبر, شيت ميتال, مصر',
    url: '/',
  },
  about: {
    title: 'من نحن - الأمل للتصنيع المعدني',
    description: 'تعرف على شركة الأمل للتصنيع المعدني، خبرتنا في صناعة المعادن، فريق العمل، والتزامنا بتقديم أعلى معايير الجودة والدقة.',
    keywords: 'عن الشركة, تصنيع معادن مصر, خبرة صناعية, جودة معادن, مصنع معادن',
    url: '/about',
  },
  services: {
    title: 'خدماتنا - حلول متكاملة لتصنيع وتشكيل المعادن',
    description: 'خدمات شاملة تشمل قص الليزر الفايبر للألواح والمواسير، ثني الصاج، تصميم الشيت ميتال، تصنيع الخزانات، السلالم، الهندريلات والجمالونات.',
    keywords: 'خدمات تصنيع معادن, قص ليزر فايبر, ثني صاج, تصميم شيت ميتال, خزانات, سلالم صناعية',
    url: '/services',
  },
  contact: {
    title: 'تواصل معنا - الأمل للتصنيع المعدني',
    description: 'تواصل مع فريق الأمل للحصول على استشارة مجانية وعرض سعر لمشروعك. اتصل الآن على ٠٢٣٨٢٤٢١١١ أو واتساب ٠١٠٠٦٠٠٩٤٩٤',
    keywords: 'اتصل بنا, عروض أسعار, استشارة تصنيع معادن, خدمة عملاء, واتساب',
    url: '/contact',
  },
};

export const structuredData = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'الأمل للتصنيع المعدني',
    alternateName: 'Al Alam Industrial',
    url: 'https://alalam-industrial.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+20-23-8242111',
      contactType: 'customer service',
      areaServed: 'EG',
      availableLanguage: ['ar', 'en'],
    },
  },
  localBusiness: {
    '@context': 'https://schema.org',
    '@type': 'MetalWorkingService',
    name: 'الأمل للتصنيع المعدني',
    telephone: '+20-23-8242111',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
    },
  },
};

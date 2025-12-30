import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '@data/contact';
import { FOOTER_LINKS } from '@data/navigation';
import { formatPhoneNumber } from '@utils/whatsapp';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-industrial-900 text-white mt-auto">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{CONTACT_INFO.company.name}</h3>
            <p className="text-gray-300 leading-relaxed">
              {CONTACT_INFO.company.fullName} - متخصصون في تصنيع وتشكيل المعادن باستخدام أحدث التقنيات.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-primary-400 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <strong>مصنع:</strong>
                <a href={`tel:${CONTACT_INFO.phones.factoryDigits}`} className="hover:text-primary-400 mr-2 number-ar" dir="ltr">
                  {formatPhoneNumber(CONTACT_INFO.phones.factory)}
                </a>
              </li>
              <li>
                <strong>واتساب:</strong>
                <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="hover:text-primary-400 mr-2 number-ar" dir="ltr">
                  {formatPhoneNumber(CONTACT_INFO.phones.mobile)}
                </a>
              </li>
              <li>
                <strong>البريد الإلكتروني:</strong>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary-400 mr-2" dir="ltr">
                  {CONTACT_INFO.email}
                </a>
              </li>
              {CONTACT_INFO.management.map((manager, idx) => (
                <li key={idx}>
                  <strong>{manager.name}:</strong> <span className="text-sm">{manager.title}</span>
                  {manager.phone && (
                    <a href={`tel:${manager.phoneDigits}`} className="block hover:text-primary-400 number-ar" dir="ltr">
                      {formatPhoneNumber(manager.phone)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>© {currentYear} {CONTACT_INFO.company.fullName}. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="footer-title">{siteContent.company.name}</h3>
              <p className="footer-text">{siteContent.company.tagline}</p>
              <div className="social-links">
                {siteContent.company.socialMedia.facebook && (
                  <a
                    href={siteContent.company.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Facebook"
                  >
                    <i className="social-icon">f</i>
                  </a>
                )}
                {siteContent.company.socialMedia.twitter && (
                  <a
                    href={siteContent.company.socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Twitter"
                  >
                    <i className="social-icon">𝕏</i>
                  </a>
                )}
                {siteContent.company.socialMedia.linkedin && (
                  <a
                    href={siteContent.company.socialMedia.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="LinkedIn"
                  >
                    <i className="social-icon">in</i>
                  </a>
                )}
                {siteContent.company.socialMedia.instagram && (
                  <a
                    href={siteContent.company.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Instagram"
                  >
                    <i className="social-icon">📷</i>
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="footer-heading">{t('services')}</h4>
              <ul className="footer-links">
                <li><Link to="/services/designing">{t('designing')}</Link></li>
                <li><Link to="/services/project-management">{t('projectManagement')}</Link></li>
                <li><Link to="/services/contracting">{t('contracting')}</Link></li>
                <li><Link to="/services/it-solutions">{t('itSolutions')}</Link></li>
              </ul>
            </motion.div>

            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="footer-heading">{t('contactInfo')}</h4>
              <ul className="footer-contact">
                <li>
                  <strong>{t('address')}:</strong>
                  <span>{siteContent.company.address}</span>
                </li>
                <li>
                  <strong>{t('phone')}:</strong>
                  <a href={`tel:${siteContent.company.phone}`}>{siteContent.company.phone}</a>
                </li>
                <li>
                  <strong>{t('email')}:</strong>
                  <a href={`mailto:${siteContent.company.email}`}>{siteContent.company.email}</a>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="footer-heading">{t('about')}</h4>
              <ul className="footer-links">
                <li><Link to="/about">{t('companyOverview')}</Link></li>
                <li><Link to="/projects">{t('projects')}</Link></li>
                <li><Link to="/events">{t('events')}</Link></li>
                <li><Link to="/contact">{t('contact')}</Link></li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>© {currentYear} {siteContent.company.name}. {t('allRightsReserved')}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

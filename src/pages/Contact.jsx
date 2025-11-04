import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('contact')}</h1>
            <p className="page-subtitle">Get in touch with us for any inquiries or project discussions</p>
          </motion.div>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="container">
          <div className="contact-grid">
            <motion.div
              className="contact-info-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-icon">📍</div>
              <h3 className="contact-info-title">{t('address')}</h3>
              <p className="contact-info-text">{siteContent.company.address}</p>
            </motion.div>

            <motion.div
              className="contact-info-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="contact-icon">📞</div>
              <h3 className="contact-info-title">{t('phone')}</h3>
              <a href={`tel:${siteContent.company.phone}`} className="contact-info-text">
                {siteContent.company.phone}
              </a>
            </motion.div>

            <motion.div
              className="contact-info-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="contact-icon">✉️</div>
              <h3 className="contact-info-title">{t('email')}</h3>
              <a href={`mailto:${siteContent.company.email}`} className="contact-info-text">
                {siteContent.company.email}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="contact-form-section">
        <div className="container">
          <div className="contact-layout">
            <motion.div
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">{t('inquiryForm')}</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">{t('yourName')}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">{t('yourEmail')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">{t('yourPhone')}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">{t('yourMessage')}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="form-input"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  {t('sendMessage')}
                </button>
              </form>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    className="success-message"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="success-icon">✓</div>
                    <p>{t('thankYou')}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div
              className="contact-map-wrapper"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">{t('officeLocations')}</h2>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841491411956!2d-73.98823492404069!3d40.75889797138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider variant="alternate" />

      <section className="social-section">
        <div className="container">
          <motion.div
            className="social-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">{t('followUs')}</h2>
            <div className="social-links-large">
              {siteContent.company.socialMedia.facebook && (
                <a
                  href={siteContent.company.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-large"
                >
                  Facebook
                </a>
              )}
              {siteContent.company.socialMedia.twitter && (
                <a
                  href={siteContent.company.socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-large"
                >
                  Twitter
                </a>
              )}
              {siteContent.company.socialMedia.linkedin && (
                <a
                  href={siteContent.company.socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-large"
                >
                  LinkedIn
                </a>
              )}
              {siteContent.company.socialMedia.instagram && (
                <a
                  href={siteContent.company.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-large"
                >
                  Instagram
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

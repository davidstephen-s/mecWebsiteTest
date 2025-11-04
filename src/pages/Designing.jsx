import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Designing = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('residential');

  const categories = {
    residential: {
      title: t('residential'),
      services: siteContent.services.designing.residential
    },
    commercial: {
      title: t('commercial'),
      services: siteContent.services.designing.commercial
    },
    industrial: {
      title: t('industrial'),
      services: siteContent.services.designing.industrial
    },
    infrastructure: {
      title: t('infrastructure'),
      services: siteContent.services.designing.infrastructure
    }
  };

  return (
    <div className="designing-page service-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('designing')}</h1>
            <p className="page-subtitle">{t('designingDesc')}</p>
          </motion.div>
        </div>
      </section>

      <section className="service-tabs-section">
        <div className="container">
          <div className="tabs-layout">
            <motion.div
              className="tabs-sidebar"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {Object.keys(categories).map((key) => (
                <button
                  key={key}
                  className={`tab-button ${activeTab === key ? 'active' : ''}`}
                  onClick={() => setActiveTab(key)}
                >
                  {categories[key].title}
                </button>
              ))}
            </motion.div>

            <div className="tabs-content">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="tab-title">{categories[activeTab].title}</h2>
                  <div className="services-list">
                    {Object.values(categories[activeTab].services).map((service, index) => (
                      <motion.div
                        key={index}
                        className="service-item"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        {service.image && (
                          <div className="service-item-image">
                            <img src={service.image} alt={service.title} loading="lazy" />
                          </div>
                        )}
                        <div className="service-item-content">
                          <h3 className="service-item-title">{service.title}</h3>
                          <p className="service-item-description">{service.description}</p>
                          <button className="btn btn-secondary">{t('getQuote')}</button>
                        </div>
                        {index < Object.values(categories[activeTab].services).length - 1 && (
                          <SectionDivider variant="small" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Designing;

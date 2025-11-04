import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Contracting = () => {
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

  const bgColors = ['bg-brown', 'bg-yellow', 'bg-brown', 'bg-yellow'];

  return (
    <div className="contracting-page service-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('contracting')}</h1>
            <p className="page-subtitle">{t('contractingDesc')}</p>
          </motion.div>
        </div>
      </section>

      {siteContent.services.contracting.image && (
        <section className="service-intro-section">
          <div className="container">
            <div className="content-split">
              <motion.div
                className="content-image"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img src={siteContent.services.contracting.image} alt="Contracting" loading="lazy" />
              </motion.div>
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="intro-text">{siteContent.services.contracting.description}</p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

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
                  <div className="contracting-sections">
                    {Object.values(categories[activeTab].services).map((service, index) => (
                      <div key={index}>
                        <motion.section
                          className={`contracting-section ${bgColors[index % bgColors.length]}`}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                          <div className="contracting-content">
                            <div className={`contracting-text ${index % 2 === 0 ? 'order-1' : 'order-2'}`}>
                              <h3 className="contracting-title">{service.title}</h3>
                              <p className="contracting-description">{service.description}</p>
                              <button className="btn btn-primary">{t('getQuote')}</button>
                            </div>
                            {service.image && (
                              <div className={`contracting-image ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                                <img src={service.image} alt={service.title} loading="lazy" />
                              </div>
                            )}
                          </div>
                        </motion.section>
                        {index < Object.values(categories[activeTab].services).length - 1 && (
                          <SectionDivider />
                        )}
                      </div>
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

export default Contracting;

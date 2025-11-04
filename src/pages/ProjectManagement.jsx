import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const ProjectManagement = () => {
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
    <div className="project-management-page service-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('projectManagement')}</h1>
            <p className="page-subtitle">{t('projectMgmtDesc')}</p>
          </motion.div>
        </div>
      </section>

      {siteContent.services.projectManagement.image && (
        <section className="service-intro-section">
          <div className="container">
            <div className="content-split">
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="intro-text">{siteContent.services.projectManagement.description}</p>
              </motion.div>
              <motion.div
                className="content-image"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img src={siteContent.services.projectManagement.image} alt="Project Management" loading="lazy" />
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
                  <div className="services-grid-alt">
                    {Object.values(categories[activeTab].services).map((service, index) => (
                      <motion.div
                        key={index}
                        className="service-card-alt"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {service.image && (
                          <div className="service-card-image">
                            <img src={service.image} alt={service.title} loading="lazy" />
                          </div>
                        )}
                        <div className="service-card-content">
                          <h3 className="service-card-title">{service.title}</h3>
                          <p className="service-card-description">{service.description}</p>
                        </div>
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

export default ProjectManagement;

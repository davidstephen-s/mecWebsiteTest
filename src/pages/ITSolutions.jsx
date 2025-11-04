import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const ITSolutions = () => {
  const { t } = useLanguage();

  return (
    <div className="it-solutions-page service-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('itSolutions')}</h1>
            <p className="page-subtitle">{t('itSolutionsDesc')}</p>
          </motion.div>
        </div>
      </section>

      {siteContent.services.itSolutions.appDevelopment && (
        <section className="it-service-section">
          <div className="container">
            <div className="content-split">
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="section-title">{siteContent.services.itSolutions.appDevelopment.title}</h2>
                <p className="section-description">{siteContent.services.itSolutions.appDevelopment.description}</p>
                <button className="btn btn-primary">{t('getQuote')}</button>
              </motion.div>
              {siteContent.services.itSolutions.appDevelopment.image && (
                <motion.div
                  className="content-image"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <img src={siteContent.services.itSolutions.appDevelopment.image} alt="App Development" loading="lazy" />
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

      {siteContent.services.itSolutions.webDevelopment && (
        <section className="it-service-section">
          <div className="container">
            <div className="content-split reverse">
              {siteContent.services.itSolutions.webDevelopment.image && (
                <motion.div
                  className="content-image"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <img src={siteContent.services.itSolutions.webDevelopment.image} alt="Web Development" loading="lazy" />
                </motion.div>
              )}
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="section-title">{siteContent.services.itSolutions.webDevelopment.title}</h2>
                <p className="section-description">{siteContent.services.itSolutions.webDevelopment.description}</p>
                <button className="btn btn-primary">{t('getQuote')}</button>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="alternate" />

      <section className="it-features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Technology Stack</h2>
          </motion.div>
          <div className="tech-grid">
            {['React', 'Node.js', 'Python', 'Flutter', 'React Native', 'AWS', 'MongoDB', 'PostgreSQL'].map((tech, index) => (
              <motion.div
                key={index}
                className="tech-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
              >
                <span className="tech-name">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ITSolutions;

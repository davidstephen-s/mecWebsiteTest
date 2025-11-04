import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('about')}</h1>
            <p className="page-subtitle">{siteContent.company.tagline}</p>
          </motion.div>
        </div>
      </section>

      {siteContent.about.overview && (
        <section className="company-overview-section">
          <div className="container">
            <div className="content-split">
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="section-title">{t('companyOverview')}</h2>
                <p className="section-description">{siteContent.about.overview.description}</p>
              </motion.div>
              {siteContent.about.overview.image && (
                <motion.div
                  className="content-image"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <img src={siteContent.about.overview.image} alt="Company Overview" loading="lazy" />
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

      <section className="vision-mission-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">{t('visionMission')}</h2>
          </motion.div>
          <div className="vm-grid">
            {siteContent.about.vision && (
              <motion.div
                className="vm-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="vm-icon">🎯</div>
                <h3 className="vm-title">{t('ourVision')}</h3>
                <p className="vm-text">{siteContent.about.vision.description}</p>
              </motion.div>
            )}
            {siteContent.about.mission && (
              <motion.div
                className="vm-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="vm-icon">🚀</div>
                <h3 className="vm-title">{t('ourMission')}</h3>
                <p className="vm-text">{siteContent.about.mission.description}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <SectionDivider variant="alternate" />

      {siteContent.about.team && siteContent.about.team.length > 0 && (
        <section className="leadership-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('leadership')}</h2>
            </motion.div>
            <div className="team-grid">
              {siteContent.about.team.map((member, index) => (
                <motion.div
                  key={index}
                  className="team-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  {member.image && (
                    <div className="team-image">
                      <img src={member.image} alt={member.name} loading="lazy" />
                    </div>
                  )}
                  <div className="team-info">
                    <h3 className="team-name">{member.name}</h3>
                    <p className="team-designation">{member.designation}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

      {siteContent.about.certifications && siteContent.about.certifications.length > 0 && (
        <section className="certifications-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('certifications')}</h2>
            </motion.div>
            <div className="certifications-grid">
              {siteContent.about.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="cert-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  {cert.logo ? (
                    <img src={cert.logo} alt={cert.name} loading="lazy" />
                  ) : (
                    <div className="cert-placeholder">
                      <span className="cert-icon">✓</span>
                      <span className="cert-name">{cert.name}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="alternate" />

      {siteContent.about.facilities && siteContent.about.facilities.length > 0 && (
        <section className="facilities-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('infrastructure')}</h2>
            </motion.div>
            <div className="facilities-carousel">
              {siteContent.about.facilities.map((facility, index) => (
                <motion.div
                  key={index}
                  className="facility-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {facility.image && (
                    <div className="facility-image">
                      <img src={facility.image} alt={facility.title} loading="lazy" />
                    </div>
                  )}
                  <div className="facility-title">{facility.title}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

      {siteContent.about.careers && (
        <section className="careers-section">
          <div className="container">
            <div className="content-split reverse">
              {siteContent.about.careers.image && (
                <motion.div
                  className="content-image"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <img src={siteContent.about.careers.image} alt="Careers" loading="lazy" />
                </motion.div>
              )}
              <motion.div
                className="content-text"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="section-title">{t('careers')}</h2>
                <p className="section-description">{siteContent.about.careers.description}</p>
                <button className="btn btn-primary">{t('joinTeam')}</button>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default About;

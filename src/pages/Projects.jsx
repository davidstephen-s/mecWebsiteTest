import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Projects = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { key: 'all', label: t('viewAll') },
    { key: 'ongoing', label: t('ongoingProjects') },
    { key: 'completed', label: t('completedProjects') },
    { key: 'featured', label: t('featuredProjectsTab') }
  ];

  const getFilteredProjects = () => {
    if (!siteContent.projects.featured) return [];

    if (activeFilter === 'all') {
      return siteContent.projects.featured;
    }
    return siteContent.projects.featured.filter(project => {
      if (activeFilter === 'featured') return true;
      return project.status === activeFilter;
    });
  };

  const filteredProjects = getFilteredProjects();

  return (
    <div className="projects-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('projects')}</h1>
            <p className="page-subtitle">Explore our portfolio of successful projects</p>
          </motion.div>
        </div>
      </section>

      <section className="projects-filter-section">
        <div className="container">
          <motion.div
            className="filter-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {filters.map((filter) => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="projects-grid-section">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="projects-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    className="project-card-full"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                  >
                    {project.image ? (
                      <div className="project-card-image">
                        <img src={project.image} alt={project.title} loading="lazy" />
                        <div className="project-card-overlay">
                          <span className="project-status">{project.status}</span>
                          <span className="project-category">{project.category}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="project-card-placeholder">
                        <span className="placeholder-icon">📁</span>
                      </div>
                    )}
                    <div className="project-card-content">
                      <h3 className="project-card-title">{project.title}</h3>
                      <p className="project-card-description">{project.description}</p>
                      {project.tags && project.tags.length > 0 && (
                        <div className="project-card-tags">
                          {project.tags.map((tag, idx) => (
                            <span key={idx} className="tag">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="no-projects"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p>No projects found for this filter.</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <SectionDivider variant="alternate" />

      <section className="project-cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-text">Let's discuss how we can help bring your vision to life with our expertise and dedication.</p>
            <button className="btn btn-primary" onClick={() => window.location.href = '/contact'}>
              {t('contact')}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;

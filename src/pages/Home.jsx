import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Home = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = siteContent.hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const quickServices = [
    {
      title: t('designing'),
      description: t('designingDesc'),
      icon: '📐',
      link: '/services/designing'
    },
    {
      title: t('projectManagement'),
      description: t('projectMgmtDesc'),
      icon: '📊',
      link: '/services/project-management'
    },
    {
      title: t('contracting'),
      description: t('contractingDesc'),
      icon: '🏗️',
      link: '/services/contracting'
    },
    {
      title: t('itSolutions'),
      description: t('itSolutionsDesc'),
      icon: '💻',
      link: '/services/it-solutions'
    }
  ];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentSlide ? 1 : 0 }}
              transition={{ duration: 1 }}
            >
              {slide.image && (
                <div
                  className="hero-bg"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
              )}
              <div className="hero-overlay" />
              <div className="container">
                <motion.div
                  className="hero-content"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <Link to="/services" className="btn btn-primary">
                    {t('exploreExpertise')}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="hero-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <SectionDivider />

      <section className="quick-services-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">{t('quickServices')}</h2>
          </motion.div>
          <div className="services-grid">
            {quickServices.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <Link to={service.link} className="service-link">
                  {t('learnMore')} →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="alternate" />

      {siteContent.projects.featured && siteContent.projects.featured.length > 0 && (
        <section className="featured-projects-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('featuredProjects')}</h2>
              <Link to="/projects" className="view-all-link">
                {t('viewAll')} →
              </Link>
            </motion.div>
            <div className="projects-grid">
              {siteContent.projects.featured.slice(0, 3).map((project, index) => (
                <motion.div
                  key={project.id}
                  className="project-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {project.image && (
                    <div className="project-image">
                      <img src={project.image} alt={project.title} loading="lazy" />
                      <div className="project-overlay">
                        <span className="project-category">{project.category}</span>
                      </div>
                    </div>
                  )}
                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags && project.tags.map((tag, idx) => (
                        <span key={idx} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider />

      {siteContent.testimonials && siteContent.testimonials.length > 0 && (
        <section className="testimonials-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('clientTestimonials')}</h2>
            </motion.div>
            <div className="testimonials-grid">
              {siteContent.testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="testimonial-card"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="testimonial-quote">"</div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.company}</span>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="alternate" />

      {siteContent.news && siteContent.news.length > 0 && (
        <section className="news-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">{t('latestNews')}</h2>
            </motion.div>
            <div className="news-grid">
              {siteContent.news.slice(0, 3).map((item, index) => (
                <motion.div
                  key={item.id}
                  className="news-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  {item.image && (
                    <div className="news-image">
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                  )}
                  <div className="news-content">
                    <span className="news-date">{item.date}</span>
                    <h3 className="news-title">{item.title}</h3>
                    <p className="news-excerpt">{item.excerpt}</p>
                    <a href="#" className="news-link">
                      {t('readMore')} →
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {siteContent.clients && siteContent.clients.length > 0 && (
        <section className="clients-section">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Our Trusted Clients</h2>
            </motion.div>
            <div className="clients-grid">
              {siteContent.clients.map((client, index) => (
                <motion.div
                  key={index}
                  className="client-logo"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  {client.logo ? (
                    <img src={client.logo} alt={client.name} loading="lazy" />
                  ) : (
                    <div className="client-placeholder">{client.name}</div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;

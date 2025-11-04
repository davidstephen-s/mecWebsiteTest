import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';
import SectionDivider from '../components/SectionDivider';

const Events = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', label: t('viewAll') },
    { key: 'Corporate Events', label: t('corporateEvents') },
    { key: 'Trade Fairs', label: t('tradeFairs') },
    { key: 'CSR Activities', label: t('csrActivities') },
    { key: 'News & Media', label: t('newsMedia') }
  ];

  const getFilteredEvents = () => {
    if (!siteContent.events) return [];

    if (activeCategory === 'all') {
      return siteContent.events;
    }
    return siteContent.events.filter(event => event.category === activeCategory);
  };

  const filteredEvents = getFilteredEvents();

  return (
    <div className="events-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">{t('events')}</h1>
            <p className="page-subtitle">Stay updated with our latest events and activities</p>
          </motion.div>
        </div>
      </section>

      <section className="events-filter-section">
        <div className="container">
          <motion.div
            className="filter-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <button
                key={category.key}
                className={`filter-btn ${activeCategory === category.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.key)}
              >
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="events-timeline-section">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="timeline-marker">
                      <div className="timeline-dot"></div>
                    </div>
                    <div className="timeline-content">
                      {event.image && (
                        <div className="timeline-image">
                          <img src={event.image} alt={event.title} loading="lazy" />
                        </div>
                      )}
                      <div className="timeline-text">
                        <span className="timeline-date">{event.date}</span>
                        <span className="timeline-category">{event.category}</span>
                        <h3 className="timeline-title">{event.title}</h3>
                        <p className="timeline-description">{event.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="no-events"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p>No events found for this category.</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <SectionDivider variant="alternate" />

      <section className="events-cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">Want to Collaborate?</h2>
            <p className="cta-text">Join us in our events and initiatives. We're always looking for partnerships and collaborations.</p>
            <button className="btn btn-primary" onClick={() => window.location.href = '/contact'}>
              {t('contact')}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Events;

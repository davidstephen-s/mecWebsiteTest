import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../content/siteContent';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { t, toggleLanguage, language, isRTL } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    {
      name: t('services'),
      path: '/services',
      dropdown: [
        { name: t('designing'), path: '/services/designing' },
        { name: t('projectManagement'), path: '/services/project-management' },
        { name: t('contracting'), path: '/services/contracting' },
        { name: t('itSolutions'), path: '/services/it-solutions' }
      ]
    },
    { name: t('projects'), path: '/projects' },
    { name: t('events'), path: '/events' },
    { name: t('contact'), path: '/contact' }
  ];

  const handleDropdownToggle = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <motion.header
      className={`header ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-text">{siteContent.company.name}</span>
          </Link>

          <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <ul className="nav-list">
              {navItems.map((item, index) => (
                <li key={index} className="nav-item">
                  {item.dropdown ? (
                    <div className="dropdown">
                      <button
                        className={`nav-link dropdown-toggle ${
                          location.pathname.startsWith(item.path) ? 'active' : ''
                        }`}
                        onClick={() => handleDropdownToggle(index)}
                      >
                        {item.name}
                        <span className="dropdown-icon">▼</span>
                      </button>
                      <AnimatePresence>
                        {openDropdown === index && (
                          <motion.ul
                            className="dropdown-menu"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.dropdown.map((subItem, subIndex) => (
                              <li key={subIndex}>
                                <Link
                                  to={subItem.path}
                                  className="dropdown-link"
                                  onClick={() => {
                                    setOpenDropdown(null);
                                    setIsMobileMenuOpen(false);
                                  }}
                                >
                                  {subItem.name}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              className="lang-toggle"
              onClick={toggleLanguage}
              aria-label="Toggle Language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

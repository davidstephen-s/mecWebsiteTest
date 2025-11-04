import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import About from './pages/About';
import Designing from './pages/Designing';
import ProjectManagement from './pages/ProjectManagement';
import Contracting from './pages/Contracting';
import ITSolutions from './pages/ITSolutions';
import Projects from './pages/Projects';
import Events from './pages/Events';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services/designing" element={<Designing />} />
              <Route path="/services/project-management" element={<ProjectManagement />} />
              <Route path="/services/contracting" element={<Contracting />} />
              <Route path="/services/it-solutions" element={<ITSolutions />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/events" element={<Events />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
          <FloatingButtons />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;

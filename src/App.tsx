import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BirthdayDecorations from './pages/BirthdayDecorations';
import AnniversaryDecorations from './pages/AnniversaryDecorations';
import BabyShowerDecorations from './pages/BabyShowerDecorations';
import NewbornWelcomeDecorations from './pages/NewbornWelcomeDecorations';
import KidsThemeDecorations from './pages/KidsThemeDecorations';
import CorporateDecorations from './pages/CorporateDecorations';
import ContactUs from './pages/ContactUs';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/birthday-decorations" element={<BirthdayDecorations />} />
            <Route path="/anniversary-decorations" element={<AnniversaryDecorations />} />
            <Route path="/baby-shower-decorations" element={<BabyShowerDecorations />} />
            <Route path="/newborn-welcome-decoration" element={<NewbornWelcomeDecorations />} />
            <Route path="/kids-theme-decoration" element={<KidsThemeDecorations />} />
            <Route path="/corporate-decoration" element={<CorporateDecorations />} />
            <Route path="/contact-us" element={<ContactUs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
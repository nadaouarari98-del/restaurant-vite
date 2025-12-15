import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import Menu from './components/Menu.jsx';
import Gallery from './components/Gallery.jsx';
import Events from './components/Events.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ReservationModal from './components/ReservationModal.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Menu />
        <Gallery />
        <Events />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ReservationModal />
    </>
  );
}
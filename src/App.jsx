import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Description from './components/Description';
import Amenities from './components/Amenities';
import VideoTour from './components/VideoTour';
import Location from './components/Location';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Description />
        <Amenities />
        <VideoTour />
        <Location />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

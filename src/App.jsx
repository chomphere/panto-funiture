import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import BestSeller from "./sections/BestSeller";
import Gallery from "./sections/Reviews";
import Footer from "./sections/Footer";
import WhyChoosingUs from "./sections/WhyChoosingUs";
import Experience from "./sections/Experience";

function App() {
  return (
    <div className="w-full overflow-hidden bg-light">
      <div className="bg-[url('/src/assets/images/hero-page.jpg')] bg-cover bg-center min-h-screen relative">
        <Navbar />
        <Hero />
        <div
          className="absolute bottom-[0rem] left-0 w-full h-32 
                      bg-gradient-to-t from-white/95 to-transparent pointer-events-none"
          style={{ transform: "translateY(25px)" }}
        ></div>
      </div>

      <WhyChoosingUs />
      <BestSeller />
      <Experience />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;

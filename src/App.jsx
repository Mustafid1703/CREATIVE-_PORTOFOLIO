
import Navbar from "./Components/Navbar/Navbar";
import IntroSplash from "./Components/IntroSplash/IntroSplash";
import HeroSection from "./Components/HeroSection/HeroSection";
import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Projects from "./Components/Projects/Projects";
import Certificate from "./Components/Certificate/Certificate";
import Gallery from "./Components/Gallery/Gallery";


function App() {
  return (
    <>
      <IntroSplash />
      <Navbar />
      <HeroSection />
      <About />
      <Skills />
      <Projects />
      <Certificate />
      <Gallery />
    </>
  );
}

export default App;

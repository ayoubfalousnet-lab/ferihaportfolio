import About from "./components/About";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProfessionalSummary from "./components/ProfessionalSummary";
import Skills from "./components/Skills";

function App() {
  return (
    <div className="min-h-screen text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProfessionalSummary />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

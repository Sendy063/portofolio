import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import WebGLFallback from "./components/WebGLFallback";
import Navbar from "./components/Navbar";
import Background3D from "./components/Background3D";
import Footer from "./components/Footer";

function checkWebGLSupport() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function App() {
  const webGLSupported = checkWebGLSupport();

  return (
    <div className="App relative min-h-screen">
      {webGLSupported && <Background3D />}
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
      {!webGLSupported && <WebGLFallback />}
    </div>
  );
}

export default App;

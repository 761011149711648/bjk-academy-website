import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Courses from "./components/Courses";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div id="top"></div>
      <Header />
      <Navbar />

      <section id="about">
        <h2>Who We Are</h2>
        <p style={{ maxWidth: 900, margin: "auto", textAlign: "center" }}>
          BJK Solutions provides highly innovative, thoroughly researched and customised IT architectural designs and solutions.
          We offer enterprise IT systems, networks & directory services, cybersecurity, and system compliance advisory services.
          Based in Ekurhuleni, Gauteng, South Africa.
        </p>
      </section>

      <Services />
      <Courses />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

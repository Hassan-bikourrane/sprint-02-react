import Header from "./components/header";
import Hero from "./components/hero";
import Program from "./components/program";
import Project from "./components/project";
import CTA from "./components/cta";
import Footer from "./components/footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA
          title="Construisez votre première page React."
          text="Un brief, cinq jours, un projet livré."
          email="contact@najm-digital.ma"
        />
      </main>
      <Footer />
    </>
  );
}

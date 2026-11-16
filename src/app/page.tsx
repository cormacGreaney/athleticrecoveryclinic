import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { CorporateTeaser } from "../components/sections/CorporateTeaser";
import { Hero } from "../components/sections/Hero";
import { Nutrition } from "../components/sections/Nutrition";
import { Services } from "../components/sections/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Nutrition />
        <CorporateTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

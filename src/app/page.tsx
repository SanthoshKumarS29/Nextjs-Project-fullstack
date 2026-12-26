import Header from "./reusableComponents/Header";
import Hero from "./homePageComponent/sections/Hero";
import Features from "./homePageComponent/sections/Features";
import Work from "./homePageComponent/sections/Work";
import About from "./homePageComponent/sections/About";
import Testimonials from "./homePageComponent/sections/Testimonials";
import CTA from "./homePageComponent/sections/CTA";
import ContactForm from "./homePageComponent/sections/ContactForm";
import Footer from "./reusableComponents/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Work />
      <About />
      <Testimonials />
      <CTA />
      <ContactForm />
      <Footer />
    </main>
  );
}

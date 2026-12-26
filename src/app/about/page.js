import Footer from "../reusableComponents/Footer";
import Header from "../reusableComponents/Header";
import AboutCTA from "./aboutComponents/AboutCTA";
import AboutHero from "./aboutComponents/AboutHero";
import AboutPrinciples from "./aboutComponents/AboutPrinciples";
import AboutStory from "./aboutComponents/AboutStory";

export const metadata = {
    title: "About Us | Studio",
    description:
        "Learn about our team, our approach, and how we create digital experiences for businesses.",
};

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutCTA />
      <Footer />
    </main>
  );
}
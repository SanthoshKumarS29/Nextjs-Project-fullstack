import Header from "../../reusableComponents/Header";
import Footer from "../../reusableComponents/Footer";
import CtaSection from "./sections/CtaSection";
import FaqSection from "./sections/FaqSection";
import FeaturesSection from "./sections/FeaturesSection";
import HeroSection from "./sections/HeroSection";
import ProcessSection from "./sections/ProcessSection";
import ServicesSection from "./sections/ServicesSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import ValuePropositionSection from "./sections/ValuePropositionSection";
import LandingPageMotion from "./LandingPageMotion";
import "./landing-page.css";

const sectionComponents = {
    hero: HeroSection,
    "value-proposition": ValuePropositionSection,
    services: ServicesSection,
    process: ProcessSection,
    features: FeaturesSection,
    cta: CtaSection,
    testimonials: TestimonialsSection,
    faq: FaqSection,
};

export default function LandingPageRenderer({ page }) {
    const theme = page.theme ?? {};
    const style = {
        "--landing-primary": theme.primaryColor ?? "#2457D6",
        "--landing-ink": theme.textColor ?? "#111827",
        "--landing-page-bg": theme.backgroundColor ?? "#FFFFFF",
    };

    return (
        <div className="landing-page" style={style}>
            <Header />
            <LandingPageMotion>
                <main>
                    {page.sections.map((section) => {
                        const SectionComponent = sectionComponents[section.type];

                        if (!SectionComponent) return null;

                        return (
                            <SectionComponent
                                key={section.id}
                                id={section.id}
                                data={section.data}
                                theme={theme}
                            />
                        );
                    })}
                </main>
            </LandingPageMotion>
            <Footer />
        </div>
    );
}

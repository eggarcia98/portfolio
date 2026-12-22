import HeroSection from "@/components/hero-section";
import FeaturedProjects from "@/components/featured-projects";

export default function HomePage() {
    return (
        <main id="main-content" className="container-page">
            <HeroSection />
            <FeaturedProjects />
        </main>
    );
}

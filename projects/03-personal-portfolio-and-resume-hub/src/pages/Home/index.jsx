import AboutSection from "../../components/AboutSection/index.jsx";
import ContactSection from "../../components/ContactSection/index.jsx";
import HeroSection from "../../components/HeroSection/index.jsx";
import JourneySection from "../../components/JourneySection/index.jsx";
import ProjectsSection from "../../components/ProjectsSection/index.jsx";
import SkillsSection from "../../components/SkillsSection/index.jsx";

const Home = ({ onContact }) => (
    <>
        <HeroSection onContact={onContact} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <JourneySection />
        <ContactSection onContact={onContact} />
    </>
);

export default Home;

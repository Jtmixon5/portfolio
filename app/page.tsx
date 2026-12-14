import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import BackgroundSections from './components/BackgroundSections';
import ContactSection from './components/ContactSection';

export default function Portfolio() {
	return (
		<>
			<Header />
			<main id="top">
				<HeroSection />
				<ExperienceSection />
				<ProjectsSection />
				<BackgroundSections />
				<ContactSection />
			</main>
		</>
	);
}

import { ArrowDown, Mail, MapPin } from 'lucide-react';
import SocialLinks from './SocialLinks';

export default function HeroSection() {
	return (
		<section className="hero relative isolate" aria-labelledby="name">
			<div className="wrap flex flex-col items-center text-center">
				<p className="availability flex items-center gap-3">
					<span aria-hidden="true" /> Open to opportunities
				</p>
				<h1 id="name">Jacob Mixon</h1>
				<p className="specialty">Digital Design &amp; Verification</p>
				<p className="intro">
					I design and test circuits in Verilog. As an intern at{' '}
					<strong>NXP Semiconductors</strong>, I helped verify DDR5 memory controllers and PHY IP integration.
				</p>
				<div className="hero-actions flex gap-3">
					<a href="#projects" className="button primary">
						View projects <ArrowDown size={18} aria-hidden="true" />
					</a>
					<a href="#contact" className="button secondary">
						<Mail size={18} aria-hidden="true" /> Get in touch
					</a>
				</div>
				<div className="social-row flex items-center gap-5">
					<SocialLinks />
					<span className="flex items-center gap-2 border-l border-white/20 pl-5 text-sm">
						<MapPin size={16} aria-hidden="true" /> Austin, TX
					</span>
				</div>
			</div>
		</section>
	);
}

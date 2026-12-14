import Image from 'next/image';
import { BriefcaseBusiness, CalendarDays } from 'lucide-react';
import SectionHeading from './SectionHeading';

const jobs = [
	{
		company: 'NXP Semiconductors',
		logo: <Image src="/nxp.svg" alt="" width={56} height={19} className="w-4/5" />,
		role: 'Digital Verification Engineer Intern',
		dates: 'Aug 2026 – Dec 2026',
		work: [
			'Supported pre-silicon verification for DDR5 memory controller development and PHY IP integration.',
			'Ran RTL lint checks to catch coding issues and potential functional defects.',
			'Analyzed clock domain crossings (CDC) to identify synchronization risks.',
			'Wrote scripts to automate routine engineering tasks.',
		],
	},
	{
		company: 'University of Georgia',
		logo: <Image src="/uga.png" alt="" width={72} height={67} />,
		role: 'Computer Operations Tech',
		dates: 'Jul 2025 – Aug 2026',
		work: [
			'Helped deploy data center hardware, diagnosed connectivity issues, and monitored system telemetry for signs of hardware or network problems.',
		],
	},
];

export default function ExperienceSection() {
	return (
		<section id="experience" className="wrap content-section">
			<SectionHeading icon={BriefcaseBusiness}>Experience</SectionHeading>
			{jobs.map(({ company, logo, role, dates, work }) => (
				<article className="job" key={company}>
					<div className="job-logo">{logo}</div>
					<div className="job-heading">
						<div>
							<h3>{role}</h3>
							<p className="organization">{company}</p>
						</div>
						<p className="date">
							<CalendarDays size={16} aria-hidden="true" /> {dates}
						</p>
					</div>
					<ul className="job-description">
						{work.map((line) => <li key={line}>{line}</li>)}
					</ul>
				</article>
			))}
		</section>
	);
}

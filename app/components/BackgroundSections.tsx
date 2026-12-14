import { CircuitBoard, GraduationCap, ScanLine, SquareTerminal, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';

const skills = [
	{
		title: 'Verification',
		icon: ScanLine,
		items: ['Verilog testbenches', 'RTL simulation', 'Directed testing', 'Memory self-checks', 'Signal-level debugging', 'RTL lint', 'CDC analysis'],
	},
	{
		title: 'Digital design & architecture',
		icon: CircuitBoard,
		items: ['RTL design', 'CPU architecture', 'Digital logic', 'FPGA design', 'DDR5 memory controllers', 'PHY IP integration', 'Cache modeling'],
	},
	{
		title: 'Languages & tools',
		icon: SquareTerminal,
		items: ['Verilog', 'C', 'C++', 'Python', 'Assembly', 'Linux', 'Git'],
	},
];

const education = [
	{
		degree: 'M.S. in Electrical and Computer Engineering',
		school: 'University of Georgia',
		date: 'Expected May 2027',
	},
	{
		degree: 'B.S. in Computer Science',
		school: 'Georgia Institute of Technology',
		date: 'Dec 2024',
	},
];

export default function BackgroundSections() {
	return (
		<>
			<section id="skills" className="wrap content-section">
				<SectionHeading icon={Wrench}>Technical skills</SectionHeading>
				<dl className="skills">
					{skills.map(({ title, icon: Icon, items }) => (
						<div key={title}>
							<dt className="flex items-center gap-3"><Icon size={21} aria-hidden="true" />{title}</dt>
							<dd>
								<ul className="tags flex flex-wrap gap-2">
									{items.map((item) => <li key={item}>{item}</li>)}
								</ul>
							</dd>
						</div>
					))}
				</dl>
			</section>
			<section id="education" className="wrap content-section">
				<SectionHeading icon={GraduationCap}>Education</SectionHeading>
				{education.map(({ degree, school, date }) => (
					<article className="education" key={degree}>
						<div>
							<h3>{degree}</h3>
							<p className="organization">{school}</p>
						</div>
						<p className="date">{date}</p>
					</article>
				))}
			</section>
		</>
	);
}

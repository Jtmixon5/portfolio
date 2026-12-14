import { Cpu } from 'lucide-react';
import ProjectArt from './ProjectArt';
import ProjectDetails from './ProjectDetails';
import SectionHeading from './SectionHeading';

const projects = [
	{
		kind: 'cpu',
		title: '32-bit single-cycle CPU',
		summary: 'I designed a CPU in Verilog and verified its instruction execution with directed tests and memory self-checks.',
		tags: ['Verilog', 'RTL design', 'Testbench'],
		details: [
			['Datapath and control', 'I built separate Verilog modules for instruction fetch, decode, and execution. The design includes a microcode ROM, ALU control, NZCV flags (negative, zero, carry, overflow), and conditional branches.'],
			['Functional verification', 'I wrote a Verilog testbench to check arithmetic results, flag updates, branch decisions, and memory behavior. I used memory self-checks to compare program output with expected values.'],
			['Debugging', 'I ran a bubble sort program and multiply instruction tests in simulation. When a test failed, I traced individual RTL signals to find the cause.'],
		],
	},
	{
		kind: 'cache',
		title: 'Cache performance simulator',
		summary: 'I built a trace-driven simulator in C to compare direct-mapped and set-associative caches across workloads.',
		tags: ['C', 'Cache modeling', 'LRU'],
		details: [
			['Cache model', 'The simulator decodes each memory address and models least recently used (LRU) replacement, writebacks on dirty evictions, and miss penalties.'],
			['Experiments', 'I varied block size, associativity, and memory access patterns to see how each configuration affected load and store hit rates.'],
			['Performance analysis', 'I compared misses and writebacks alongside memory and total cycles per instruction (CPI) to measure the cost of memory accesses.'],
		],
	},
	{
		kind: 'pwm',
		title: 'FPGA servo controller',
		summary: 'I built a Verilog peripheral to control the position and speed of multiple hobby servos.',
		tags: ['Verilog', 'FPGA', 'PWM'],
		details: [
			['Pulse generation', 'I implemented pulse-width modulation (PWM) logic on an FPGA to generate the timing signals for multiple servos. Configurable pulse width ranges let the controller accommodate different servos.'],
			['Control interface', 'I designed a register-mapped interface and added velocity control so software can set how quickly a servo moves between positions.'],
		],
	},
] as const;

export default function ProjectsSection() {
	return (
		<section id="projects" className="wrap content-section">
			<SectionHeading icon={Cpu}>Selected projects</SectionHeading>
			<div className="projects grid gap-5">
				{projects.map(({ kind, title, summary, tags, details }) => (
					<article className="project flex flex-col overflow-hidden" key={kind}>
						<ProjectArt kind={kind} />
						<div className="flex flex-1 flex-col items-start">
							<h3>{title}</h3>
							<p>{summary}</p>
							<ul className="tags flex flex-wrap gap-2">
								{tags.map((tag) => <li key={tag}>{tag}</li>)}
							</ul>
							<ProjectDetails title={title}>
								{details.map(([heading, description]) => (
									<div key={heading}>
										<h4>{heading}</h4>
										<p>{description}</p>
									</div>
								))}
							</ProjectDetails>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

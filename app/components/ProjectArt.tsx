import { useId } from 'react';

function Datapath() {
	return (
		<>
			<g stroke="#8794a5" fill="#171d25" strokeWidth="1.25">
				<rect x="55" y="44" width="66" height="80" rx="4" />
				<path d="M55 72h66M55 89h66M55 106h66" />
				<path d="M178 39L251 65V103L178 129V98L193 84L178 70Z" fill="currentColor" fillOpacity=".17" stroke="currentColor" />
			</g>
			<g fill="none" stroke="currentColor" strokeWidth="1.5">
				<path d="M121 80H143V56H176M121 114H152V111H176M251 84H316" />
				<path d="M282 84V143H34V84H53" />
				<path d="M173 52L177 56L173 60M173 107L177 111L173 115M312 80L316 84L312 88M49 80L53 84L49 88" />
				<path d="M169 23H218V53M214 49L218 53L222 49" stroke="#a0aabb" />
			</g>
			<g fill="currentColor">
				<circle cx="121" cy="80" r="2.5" />
				<circle cx="121" cy="114" r="2.5" />
				<circle cx="282" cy="84" r="3" />
			</g>
			<text x="88" y="63">REG</text>
			<text x="220" y="89">ALU</text>
			<text x="150" y="28">OP</text>
		</>
	);
}

function Cache() {
	return (
		<>
			<text x="53" y="89" fill="currentColor">SET</text>
			<path d="M75 84H209M81 80L85 84L81 88M204 80L208 84L204 88" fill="none" stroke="currentColor" strokeWidth="1.5" />
			{[88, 211].map((x, way) => (
				<g key={way} transform={`translate(${x} 0)`}>
					<text x="52" y="32">WAY {way}</text>
					<g stroke="#758297">
						<rect y="44" width="104" height="96" rx="3" fill="#171d25" />
						<path d="M0 60H104M0 108H104M0 124H104M28 44V140" />
						<rect y="76" width="104" height="16" stroke="currentColor" fill="currentColor" fillOpacity=".21" />
						<path d="M28 76V92" stroke="currentColor" />
					</g>
				</g>
			))}
		</>
	);
}

function PulseTrains() {
	return (
		<>
			<path d="M68 18V150M208 18V150" stroke="#758297" strokeDasharray="3 4" />
			{['A', 'B', 'C'].map((channel, index) => {
				const width = 28 + index * 14;
				return (
					<g key={channel} transform={`translate(0 ${51 + index * 44})`}>
						<text x="38" y="-6">{channel}</text>
						<path
							d={`M54 0H68V-22h${width}V0H165M178 0H208V-22h${width}V0H320`}
							stroke="currentColor"
							strokeWidth="1.8"
							fill="currentColor"
							fillOpacity=".13"
						/>
						<path d="M166 5L172 -5M172 5L178 -5" stroke="#a0aabb" strokeWidth="1.4" />
					</g>
				);
			})}
		</>
	);
}

const diagrams = { cpu: Datapath, cache: Cache, pwm: PulseTrains };

export default function ProjectArt({ kind }: { kind: keyof typeof diagrams }) {
	const gridId = useId();
	const Diagram = diagrams[kind];

	return (
		<svg viewBox="0 0 360 168" width="100%" aria-hidden="true" color="var(--accent)">
			<defs>
				<pattern id={gridId} width="12" height="12" patternUnits="userSpaceOnUse">
					<circle cx="6" cy="6" r=".8" fill="#303741" />
				</pattern>
			</defs>
			<rect width="360" height="168" fill="#0d1014" />
			<rect width="360" height="168" fill={`url(#${gridId})`} />
			<g fill="#e5eaf1" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize="14" strokeLinejoin="round">
				<Diagram />
			</g>
		</svg>
	);
}

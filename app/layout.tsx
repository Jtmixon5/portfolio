import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

const title = 'Jacob Mixon | Digital Design & Verification';
const description =
	'Jacob Mixon’s digital design and verification portfolio. Explore DDR5 verification at NXP Semiconductors, a 32-bit Verilog CPU, cache simulation, and FPGA design.';

export const metadata: Metadata = {
	metadataBase: new URL('https://jacobmixon.com'),
	title,
	description,
	authors: [{ name: 'Jacob Mixon' }],
	creator: 'Jacob Mixon',
	openGraph: {
		title,
		description,
		url: '/',
		siteName: 'Jacob Mixon',
		locale: 'en_US',
		type: 'website',
	},
	twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body className="antialiased">{children}</body>
		</html>
	);
}

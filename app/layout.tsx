import type { Metadata } from 'next';
import { Geist_Mono, Instrument_Serif } from 'next/font/google';
import "./globals.css"
import { PostHogProvider } from '@/components/posthog-provider';
import { DataDomeProvider } from '@/components/datadome-provider';
import { CookieBanner } from '@/components/cookie-banner';
import { SecureBoot } from '@/components/secure-boot';
import { AssetLoader } from '@/components/asset-loader';
import { IntercomProvider } from '@/components/intercom-provider';
import { SpinnerNav } from '@/components/spinner-nav';
import { CopyrightRenderer } from '@/components/copyright-renderer';

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const instrumentSerif = Instrument_Serif({
	variable: '--font-instrument',
	subsets: ['latin'],
	weight: '400',
	style: ['italic', 'normal'],
});

export const metadata: Metadata = {
	title: {
		default: 'Glynnster Photos',
		template: '%s | Glynnster Photos',
	},
	description: "Super cool site description (i dont know what to put here), well anyway, im a photographer in ballinrobe.",
	generator: 'odinglynn.com',
	applicationName: 'Glynnster Photos',
	referrer: 'origin-when-cross-origin',
	keywords: ['Photography', 'Ballinrobe', 'Odin', 'Glynnster', 'Photos', 'Portfolio', 'Gallery', 'Skibidi Glynnster', 'Ballinrobe Photographer', 'Odin Glynn-Martin', 'Odin Glynn', 'Odin Martin Glynn', 'Odin Glynn Martin', 'Mayo Photographer'],
	authors: [{ name: 'Odin Glynn-Martin', url: 'https://odinglynn.com' }],
	creator: 'Odin Glynn-Martin',
	publisher: 'Odin Glynn-Martin',
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL('https://odinglynn.com'),
	alternates: {
		canonical: '/',
	},
	openGraph: {
		title: 'Glynnster Photos',
		description: "Super cool site description (i dont know what to put here), well anyway, im a photographer in ballinrobe.",
		url: 'https://odinglynn.com',
		siteName: 'Glynnster Photos',
		images: [
			{
				url: '/favicon.png',
				width: 800,
				height: 600,
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Glynnster Photos',
		description: "Super cool site description (i dont know what to put here), well anyway, im a photographer in ballinrobe.",
		images: ['/favicon.png'],
	},
	icons: {
		icon: '/favicon.png',
		shortcut: '/favicon.png',
		apple: '/favicon.png',
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistMono.variable} ${instrumentSerif.variable} antialiased`}
			>
				<PostHogProvider>
					<DataDomeProvider />
					<IntercomProvider />
					<div suppressHydrationWarning>
						<SecureBoot />
					</div>
					<AssetLoader />
					{children}
					<CookieBanner />
					<SpinnerNav />
					<div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold pointer-events-none">
						<CopyrightRenderer />
					</div>
				</PostHogProvider>
			</body>
		</html>
	);
}

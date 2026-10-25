import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/site";

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-ibm-plex-mono",
    display: "swap",
    fallback: ["Courier New", "monospace"],
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
};

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: site.title,
        template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name }],
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    alternates: {
        canonical: site.url,
    },
    openGraph: {
        type: "website",
        url: site.url,
        title: site.title,
        description: site.description,
        siteName: site.name,
        locale: site.locale,
        images: [
            {
                url: "/opengraph-image",
                alt: site.name,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: site.title,
        description: site.description,
        images: [
            {
                url: "/opengraph-image",
                alt: site.name,
            },
        ],
        // site: site.twitterHandle || undefined,
        // creator: site.twitterHandle || undefined,
    },
    icons: {
        icon: "/favicon.ico",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={ibmPlexMono.variable} suppressHydrationWarning>
            <body className="bg-white text-slate-900 dark:bg-[#0f0f1e] dark:text-slate-50">
                <ThemeProvider>{children}</ThemeProvider>
            </body>
        </html>
    );
}

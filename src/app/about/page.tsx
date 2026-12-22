import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
    title: "About",
    description: `About ${site.name} and his work in backend engineering, cloud, and networking.`,
    alternates: { canonical: "/about" },
};

const skills = [
    ["Backend", "TypeScript, Node.js, Python, SQL, REST APIs"],
    ["Data", "PostgreSQL, MySQL, Redis, query optimization"],
    ["Infrastructure", "Docker, Google Cloud, CI/CD, Linux, networking"],
    ["Frontend", "Next.js, Tailwind CSS, responsive component design"],
];

export default function AboutPage() {
    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <p className="annotation accent">About / Erick Garcia</p>
                <h1>Backend engineering and infrastructure</h1>
            </header>
            <div className="about-grid">
                <section aria-label="Biography" className="about-bio">
                    <p>I&apos;m a backend engineer based in Brisbane, Australia. I work on production reliability, cloud deployments, and database performance.</p>
                    <p>My projects include turning laboratory analyzer messages into usable healthcare data, syncing ERP systems, and migrating a live production database with no downtime.</p>
                    <p>I&apos;m currently studying Telecommunications Engineering, which complements my work on Linux, cloud services, and networks.</p>
                    <div className="hero-actions">
                        <Link className="action-button" href="/contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
                        <a className="text-link" href="/Erick_Garcia_Resume.pdf" download>Résumé <ArrowDownToLine size={16} aria-hidden="true" /></a>
                    </div>
                </section>
                <section className="skills-section" aria-labelledby="skills-title">
                    <h2 id="skills-title">Tools &amp; disciplines</h2>
                    <dl>
                        {skills.map(([area, tools]) => (
                            <div key={area}>
                                <dt className="annotation">{area}</dt>
                                <dd>{tools}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>
        </main>
    );
}

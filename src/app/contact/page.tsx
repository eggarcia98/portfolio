import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Contact" };

const channels = [
    { label: "Email", value: "eggarcia9814@gmail.com", href: "mailto:eggarcia9814@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/eggarcia98", href: "https://www.linkedin.com/in/eggarcia98" },
    { label: "GitHub", value: "github.com/eggarcia98", href: "https://github.com/eggarcia98" },
];

export default function ContactPage() {
    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <p className="annotation accent">Contact / Brisbane, Australia</p>
                <h1>Get in touch</h1>
                <p>Open to backend engineering, cloud and DevOps, and technical support roles in Brisbane or remotely.</p>
            </header>
            <ul className="contact-list" role="list">
                {channels.map(({ label, value, href }) => (
                    <li key={label}>
                        <a href={href}>
                            <span className="annotation">{label}</span>
                            <span className="contact-value">{value}</span>
                            <ArrowUpRight size={21} aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    );
}

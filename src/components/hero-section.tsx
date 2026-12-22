import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

function IntegrationDrawing() {
    return (
        <svg viewBox="0 0 560 320" role="img" aria-labelledby="integration-title integration-description">
            <title id="integration-title">From analyzer to structured data</title>
            <desc id="integration-description">A lab analyzer sends an HL7 message to the Cloud Run proxy. The proxy parses and validates the message and emits JSON.</desc>
            <defs>
                <pattern id="drawing-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".12" />
                </pattern>
            </defs>
            <path d="M0 0h560v320H0z" fill="url(#drawing-grid)" />
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M19 29V19h10m502 0h10v10M19 291v10h10m502 0h10v-10" />
                <path d="M28 164h504" strokeDasharray="3 6" opacity=".4" />
                <path d="M49 112h112v104H49z" className="diagram-fill" />
                <path d="m49 112 16-13h112v104l-16 13m0-104 16-13M69 128h65v34H69zM55 216v9h15v-9m72 0v9h15v-9" />
                <path d="M76 146h10l5-9 8 17 7-12h17" className="diagram-accent" />
                <path d="M69 179h64m-64 8h64m-64 8h64" />
                <path d="M230 102h112v124H230z" className="diagram-fill" />
                <path d="m230 102 13-12h112v124l-13 12m0-124 13-12M250 123h72v82h-72zM250 142h72m-72 22h72m-72 22h72" />
                <path d="M261 132h12m-12 21h24m-24 22h17m-17 21h22" className="diagram-accent" />
                <path d="M416 107h64l29 29v91h-93z" className="diagram-fill" />
                <path d="M480 107v29h29m-76 48h58m-58 13h45m-45 13h58" />
                <path d="M448 151h-4v6l-5 4 5 4v6h4m16-20h4v6l5 4-5 4v6h-4" className="diagram-accent" />
                <path d="M177 164h53m-7-6 7 6-7 6m132-6h61m-7-6 7 6-7 6" className="diagram-accent" strokeWidth="2" />
                <path d="M105 79v-21h359v21m-178-21v17" strokeDasharray="3 4" />
            </g>
            <g className="diagram-label" textAnchor="middle">
                <text x="105" y="254">LAB ANALYZER</text>
                <text x="286" y="254">CLOUD RUN PROXY</text>
                <text x="462" y="254">JSON OUTPUT</text>
                <text x="203" y="151" className="diagram-text-accent">HL7</text>
            </g>
            <g className="diagram-label diagram-text-accent" textAnchor="middle">
                <text x="105" y="49">01</text>
                <text x="286" y="49">02</text>
                <text x="462" y="49">03</text>
            </g>
        </svg>
    );
}

export default function HeroSection() {
    return (
        <section className="home-hero" aria-labelledby="home-title">
            <div className="home-intro">
                <p className="annotation accent">Backend engineer / Brisbane, AU</p>
                <h1 id="home-title">Erick<br />Garcia<span className="name-stop" aria-hidden="true">.</span></h1>
                <p className="intro-description">
                    I build and support the software behind healthcare integrations, live database migrations, and cloud deployments.
                </p>
                <div className="hero-actions">
                    <Link href="/projects" className="action-button">Explore work <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <a href="/Erick_Garcia_Resume.pdf" className="text-link" download>Résumé <ArrowDownToLine size={16} aria-hidden="true" /></a>
                </div>
                <p className="availability annotation"><span aria-hidden="true" /> Open to local and remote opportunities</p>
            </div>

            <figure className="hero-figure">
                <div className="figure-heading annotation"><span>Fig. 01</span><span>Healthcare integration</span></div>
                <IntegrationDrawing />
                <figcaption>
                    <span>From lab analyzer to structured data.</span>
                    <Link href="/projects/hl7-proxy" className="text-link">Read case study <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </figcaption>
            </figure>
        </section>
    );
}

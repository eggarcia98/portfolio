import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="site-footer">
            <div className="container-page footer-inner">
                <div>
                    <p className="footer-name">Erick Garcia</p>
                    <p className="annotation">Backend engineer · Brisbane, Australia</p>
                </div>
                <nav aria-label="Footer navigation">
                    <Link href="/contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></Link>
                    <a href="https://www.linkedin.com/in/eggarcia98">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
                    <a href="https://github.com/eggarcia98">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
                    <a href="/Erick_Garcia_Resume.pdf" download>Résumé (PDF) <ArrowUpRight size={14} aria-hidden="true" /></a>
                </nav>
            </div>
        </footer>
    );
}

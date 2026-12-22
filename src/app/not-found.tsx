import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <p className="annotation accent">404</p>
                <h1>Page not found</h1>
                <p>This address doesn&apos;t open a portfolio page.</p>
            </header>
            <Link className="action-button" href="/projects">
                Browse work <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
        </main>
    );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
    title: string;
    subtitle: string;
    stack: string[];
    children: React.ReactNode;
    backHref?: string;
};

export function CaseStudy({ title, subtitle, stack, children, backHref = "/projects" }: Props) {
    const backLabel = backHref.endsWith("/personal")
        ? "Personal projects"
        : backHref.endsWith("/professional")
            ? "Professional projects"
            : "All projects";

    return (
        <main id="main-content" className="container-page interior-page case-study">
            <header className="interior-heading case-heading">
                <Link className="text-link return-link" href={backHref}><ArrowLeft size={16} aria-hidden="true" /> {backLabel}</Link>
                <h1>{title}</h1>
                <p>{subtitle}</p>
                <div className="case-stack">
                    <span className="annotation">Stack</span>
                    <ul aria-label="Technology stack">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
            </header>
            <article className="article">{children}</article>
            <div className="case-end">
                <Link className="text-link return-link" href={backHref}><ArrowLeft size={16} aria-hidden="true" /> Back to {backLabel.toLowerCase()}</Link>
            </div>
        </main>
    );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectIndex({
    projects,
    heading = "h3",
}: {
    projects: Project[];
    heading?: "h2" | "h3";
}) {
    const Heading = heading;
    if (!projects.length) {
        return <p className="index-empty">There are no projects in this category yet.</p>;
    }

    return (
        <ol className="project-index" role="list">
            {projects.map(({ title, summary, impact, tags, href }, index) => (
                <li key={href}>
                    <Link className="project-entry" href={href}>
                        <span aria-hidden="true" className="annotation entry-number">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                            <Heading className="entry-title">{title}</Heading>
                            {tags.length > 0 && <p className="annotation entry-tags">{tags.join(" / ")}</p>}
                        </div>
                        <div className="entry-detail">
                            <p>{summary}</p>
                            {impact && <p className="entry-impact">{impact}</p>}
                        </div>
                        <ArrowUpRight className="entry-arrow" size={20} aria-hidden="true" />
                    </Link>
                </li>
            ))}
        </ol>
    );
}

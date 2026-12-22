import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ProjectIndex } from "@/components/project-index";
import { getPersonalProjects, getProfessionalProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default async function ProjectsPage() {
    const [professional, personal] = await Promise.all([
        getProfessionalProjects(),
        getPersonalProjects(),
    ]);

    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <p className="annotation accent">Project index</p>
                <h1>Work</h1>
                <p>Production case studies and independent projects across backend engineering, data, and infrastructure.</p>
                <nav className="jump-links" aria-label="Project categories">
                    <a href="#professional" className="text-link">Professional <ArrowDown size={16} aria-hidden="true" /></a>
                    <a href="#personal" className="text-link">Personal <ArrowDown size={16} aria-hidden="true" /></a>
                </nav>
            </header>
            <section id="professional" className="project-group" aria-labelledby="professional-title">
                <div className="section-heading">
                    <h2 id="professional-title">Professional</h2>
                    <Link href="/projects/professional" className="text-link">Professional index <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
                <ProjectIndex projects={professional} />
            </section>
            <section id="personal" className="project-group" aria-labelledby="personal-title">
                <div className="section-heading">
                    <h2 id="personal-title">Personal</h2>
                    <Link href="/projects/personal" className="text-link">Personal index <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
                <ProjectIndex projects={personal} />
            </section>
        </main>
    );
}

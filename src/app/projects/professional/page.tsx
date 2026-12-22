import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectIndex } from "@/components/project-index";
import { getProfessionalProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Professional projects" };

export default async function ProfessionalProjectsPage() {
    const projects = await getProfessionalProjects();

    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <Link href="/projects" className="text-link return-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
                <h1>Professional projects</h1>
                <p>Production case studies covering healthcare integrations, database migrations, and reliability.</p>
            </header>
            <section aria-label="Professional project index">
                <ProjectIndex projects={projects} heading="h2" />
            </section>
        </main>
    );
}

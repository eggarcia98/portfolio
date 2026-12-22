import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectIndex } from "@/components/project-index";
import { getPersonalProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Personal projects" };

export default async function PersonalProjectsPage() {
    const projects = await getPersonalProjects();

    return (
        <main id="main-content" className="container-page interior-page">
            <header className="interior-heading">
                <Link href="/projects" className="text-link return-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
                <h1>Personal projects</h1>
                <p>Independent projects from the home server to the web.</p>
            </header>
            <section aria-label="Personal project index">
                <ProjectIndex projects={projects} heading="h2" />
            </section>
        </main>
    );
}

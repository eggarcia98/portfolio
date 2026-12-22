import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectIndex } from "@/components/project-index";
import type { Project } from "@/lib/projects";

const featuredProjects: Project[] = [
    {
        href: "/projects/hl7-proxy",
        title: "HL7 Data Proxy",
        summary: "Transforms analyzer messages into JSON for healthcare data ingestion.",
        tags: ["Healthcare integration", "Cloud Run"],
        impact: "~50% faster onboarding",
    },
    {
        href: "/projects/personal/home-server",
        title: "Home Server Infrastructure",
        summary: "A self-hosted platform for file sync, document collaboration, and shared authentication.",
        tags: ["Infrastructure", "Docker"],
    },
    {
        href: "/projects/personal/los-guayacos",
        title: "Los Guayacos Restaurant",
        summary: "A restaurant website whose account system connects to the home server.",
        tags: ["Web platform", "Next.js"],
    },
];

export default function FeaturedProjects() {
    return (
        <section className="selected-work" aria-labelledby="selected-title">
            <div className="section-heading">
                <h2 id="selected-title">Selected work</h2>
                <Link href="/projects" className="text-link">All projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <ProjectIndex projects={featuredProjects} />
        </section>
    );
}

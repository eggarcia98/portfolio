import { ServiceImageGallery } from "@/components/service-image-gallery";
import { CaseStudy } from "@/components/case-study";
import { atreonProject } from "@/lib/projects";
import desktop from "./desktop.png";
import overview from "./overview.png";
import rooms from "./rooms.png";

const screenshots = [
    {
        src: desktop.src,
        alt: "Claude Code running beside the file explorer and project scripts in an Atreon room.",
    },
    {
        src: overview.src,
        alt: "Mobile overview showing active Codex and Claude Code sessions and recent rooms.",
    },
    {
        src: rooms.src,
        alt: "Atreon navigation drawer with room search, Git branches and proposed rooms.",
    },
];

export default function AtreonPage() {
    return (
        <CaseStudy
            title={atreonProject.title}
            subtitle="A shared workspace for AI-assisted development on desktop and mobile"
            backHref="/projects/personal"
            stack={atreonProject.tags}
        >
            <h2>Overview</h2>
            <p>
                Inspired by <a href="https://orca.dev/">Orca</a>,{" "}
                I built Atreon to manage development across repositories, coding
                agents, and devices. A room is a workspace for one change. For
                example, when a feature touches both a mobile app and its API,
                I can work on both repositories in the same room and keep the
                implementation plan alongside the code.
            </p>

            <h2>From Desktop to Mobile</h2>
            <p>
                On desktop, I can work with a coding agent and preview a local
                app through a forwarded port. When I step away, I can open the
                room on my phone to follow the session and respond to questions.
            </p>

            <div className="not-prose my-8 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 [&_img]:max-h-[65svh] [&_button_img]:max-h-full">
                <ServiceImageGallery serviceName={atreonProject.title} images={screenshots} />
            </div>

            <h2>Repositories and Files</h2>
            <p>
                I can clone remote Git repositories into a catalog over SSH or
                HTTPS. When I create a room, Atreon gives each repository its own
                Git worktree. That lets me switch between features without
                stashing unfinished changes in another room.
            </p>
            <p>
                The file manager lets me browse the project tree and create
                files and folders beside the agent console. I can review changes
                and run repository scripts, such as a test suite or a local
                development server, from the same workspace.
            </p>

            <h2>Agents and Skills Manager</h2>
            <p>
                I can check which versions of Claude Code, Codex, and OpenCode
                are available and see which agents are running in each room.
                The skills manager lets me maintain reusable instructions for
                recurring tasks, such as updating a room plan after a test run.
            </p>

            <h2>Integrations</h2>
            <p>
                With the Azure DevOps integration, I can link a work item to a
                room, bring in its child tasks, and read the discussion. As
                work progresses, I can refresh the linked items and post a
                progress update back to the original work item.
            </p>

            <h2>Room Docs</h2>
            <p>
                Each room has a documentation page that shows the scope, tasks,
                verification results, and decisions behind a change. If I stop
                after testing the API, I can record which checks passed and
                what still needs testing on mobile. The next agent session
                starts with a handoff generated from that plan.
            </p>
        </CaseStudy>
    );
}

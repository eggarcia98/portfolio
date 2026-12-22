import { CaseStudy } from "@/components/case-study";
import Image from "next/image";
import { Github, Globe } from "lucide-react";

export default function LosGuayacosPage() {
    return (
        <CaseStudy
            title="Los Guayacos — Restaurant Business"
            subtitle="Restaurant website and account management"
            backHref="/projects/personal"
            stack={["Next.js", "TypeScript", "Cloudflare Pages", "Supabase", "Authentication"]}
        >
            <h2>Overview</h2>
            <p>
                Los Guayacos is a restaurant business web presence built with modern web standards. The application showcases the restaurant brand, integrates online ordering or reservation capabilities, and leverages centralized authentication via the home server infrastructure.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_10rem] sm:gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
                <figure className="case-screenshot overflow-hidden sm:flex sm:h-72 sm:items-center sm:justify-center lg:h-96">
                    <Image unoptimized width={2256} height={1470}
                        src="/diagrams/los-guayacos/web.png"
                        alt="Los Guayacos web version"
                        className="block h-auto w-full sm:h-full sm:w-full sm:object-contain"
                    />
                </figure>

                <figure className="case-screenshot overflow-hidden sm:flex sm:h-72 sm:items-center sm:justify-center lg:h-96">
                    <Image unoptimized width={1136} height={2228}
                        src="/diagrams/los-guayacos/mobile.png"
                        alt="Los Guayacos mobile version"
                        className="mx-auto block h-auto w-full max-w-sm sm:h-full sm:w-full sm:max-w-none sm:object-contain"
                    />
                </figure>
            </div>

            <div className="not-prose flex flex-wrap gap-3">
                <a
                    href="https://preview.food-order-system.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-button"
                >
                    <Globe className="h-4 w-4" />
                    Open demo
                </a>
                <a
                    href="https://github.com/eggarcia98/food-order-system"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                >
                    <Github className="h-4 w-4" />
                    View on GitHub
                </a>
            </div>

            <h2>Technology Stack</h2>
            <ul>
                <li>
                    <strong>Next.js:</strong> Full-stack React framework for fast, SEO-friendly web presence
                </li>
                <li>
                    <strong>Cloudflare Pages:</strong> Global CDN deployment for edge performance and zero cold-starts
                </li>
                <li>
                    <strong>Supabase Authentication:</strong> Centralized auth service running on the home server, enabling order history and account management
                </li>
                <li>
                    <strong>TypeScript:</strong> Type-safe development for reliability and maintainability
                </li>
            </ul>

            <h2>Key Features</h2>
            <ul>
                <li>Restaurant information, menu, and location display</li>
                <li>User authentication via Supabase (running on home server)</li>
                <li>Account management for order history and preferences</li>
                <li>Fast global delivery via Cloudflare Pages edge network</li>
                <li>Responsive design for mobile ordering/browsing</li>
            </ul>

            <h2>Integration with Home Server</h2>
            <p>
                Los Guayacos authenticates users against the custom Supabase instance running on the home server. This enables a seamless omnichannel experience where customers can manage their accounts across multiple services, all backed by a single authentication gateway.
            </p>

            <h2>Deployment & Performance</h2>
            <ul>
                <li>Deployed on Cloudflare Pages for global edge performance</li>
                <li>Zero-downtime deployments with automatic rollbacks</li>
                <li>Integrated with home server auth via secure API calls</li>
                <li>Analytics and performance monitoring via Cloudflare</li>
            </ul>
        </CaseStudy>
    );
}

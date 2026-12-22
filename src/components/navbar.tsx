"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const links = [
    { href: "/projects", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <header className="masthead">
            <a className="skip-link" href="#main-content">Skip to content</a>
            <div className="container-page masthead-inner">
                <Link className="wordmark" href="/" aria-current={pathname === "/" ? "page" : undefined}>
                    <span className="registration-mark" aria-hidden="true">+</span>
                    {site.name}
                </Link>
                <nav aria-label="Main navigation">
                    {links.map(({ href, label }) => {
                        const current = pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={current ? "page" : undefined}
                                data-active={current || pathname.startsWith(href + "/")}
                            >
                                {label}
                            </Link>
                        );
                    })}
                </nav>
                <ThemeToggle />
            </div>
        </header>
    );
}

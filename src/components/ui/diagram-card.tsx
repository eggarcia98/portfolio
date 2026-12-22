import Image from "next/image";
import { Maximize2 } from "lucide-react";

type DiagramCardProps = {
    src: string;
    alt: string;
    width: number;
    height: number;
    fullscreenHref?: string;
};

export function DiagramCard({ src, alt, width, height, fullscreenHref }: DiagramCardProps) {
    return (
        <figure className="case-figure">
            <Image src={src} alt={alt} width={width} height={height} unoptimized />
            <figcaption className="diagram-caption">
                <span>{alt}</span>
                <a
                    href={fullscreenHref ?? src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                >
                    Open full-size diagram <Maximize2 size={15} aria-hidden="true" />
                </a>
            </figcaption>
        </figure>
    );
}

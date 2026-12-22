"use client";

import Image from "next/image";
import { useState } from "react";

export type ServiceImage = {
    src: string;
    alt: string;
    width: number;
    height: number;
};

type ServiceImageGalleryProps = {
    serviceName: string;
    images: ServiceImage[];
};

export function ServiceImageGallery({ serviceName, images }: ServiceImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeImage = images[activeIndex] ?? images[0];

    if (!activeImage) return null;

    return (
        <div className="gallery">
            <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                unoptimized
                className="gallery-image"
            />
            {images.length > 1 && (
                <div className="gallery-thumbs" role="group" aria-label={`${serviceName} screenshots`}>
                    {images.map(({ src }, index) => (
                        <button
                            key={src}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Show ${serviceName} screenshot ${index + 1}`}
                            aria-pressed={index === activeIndex}
                        >
                            <Image src={src} alt="" width={60} height={40} unoptimized />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

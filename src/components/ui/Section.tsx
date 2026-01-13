// src/components/ui/Section.tsx
import React from 'react';

interface SectionProps {
    title: string;
    body: string;
    image?: string;
}

export default function Section({ title, body, image }: SectionProps) {
    return (
        <div className="my-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">{title}</h3>
                <p className="text-neutral-600 leading-relaxed">{body}</p>
            </div>
            {image && (
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-video bg-neutral-100 flex items-center justify-center">
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                </div>
            )}
        </div>
    );
}

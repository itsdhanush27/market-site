'use client';

import React, { useState } from 'react';

interface Tab {
    title: string;
    content: React.ReactNode;
}

interface TabGroupProps {
    tabs: Tab[];
}

export default function TabGroup({ tabs }: TabGroupProps) {
    const [active, setActive] = useState(0);

    if (!tabs || tabs.length === 0) return null;

    return (
        <div className="my-8">
            <div className="flex border-b border-neutral-200 mb-4 overflow-x-auto">
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        className={`px-4 py-2 -mb-px text-sm font-medium whitespace-nowrap transition-colors ${active === idx ? 'border-b-2 border-primary-600 text-primary-600' : 'text-neutral-600 hover:text-neutral-900 focus:outline-none'}`}
                        onClick={() => setActive(idx)}
                    >
                        {tab.title}
                    </button>
                ))}
            </div>
            <div className="p-6 border border-neutral-200 rounded-2xl bg-white shadow-sm transition-all">
                {tabs[active] && tabs[active].content}
            </div>
        </div>
    );
}

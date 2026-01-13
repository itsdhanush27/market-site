'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
    const pathname = usePathname();

    useEffect(() => {
        // Immediate scroll to top without animation to prevent oscillation
        window.scrollTo(0, 0);
    }, [pathname]);

    // Also handle initial page load/refresh
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return null;
}

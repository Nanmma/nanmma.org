"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ScrollToHashElement() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // If the hash is present in the URL
        if (typeof window !== "undefined" && window.location.hash) {
            const hash = window.location.hash.substring(1); // Remove the '#' character

            // Find the element with the ID
            const element = document.getElementById(hash);

            if (element) {
                // Add a small delay to ensure the DOM is fully loaded
                setTimeout(() => {
                    element.scrollIntoView({
                        behavior: "smooth",
                    });
                }, 100);
            }
        }
    }, [pathname, searchParams]); // Run this effect when route changes

    return null; // This component doesn't render anything
}

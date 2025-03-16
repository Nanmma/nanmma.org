"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToHashElement() {
    const pathname = usePathname();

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
    }, [pathname]); // Only depend on pathname changes, not searchParams

    return null; // This component doesn't render anything
}

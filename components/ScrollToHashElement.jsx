"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ScrollToHashElement() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // If the hash is present in the URL
        if (typeof window !== "undefined") {
            // Get the hash from the URL
            const hash = window.location.hash;
            
            if (hash) {
                const id = hash.substring(1); // Remove the '#' character
                
                // Find the element with the ID
                const element = document.getElementById(id);
                
                if (element) {
                    // Add a small delay to ensure the DOM is fully loaded
                    setTimeout(() => {
                        element.scrollIntoView({
                            behavior: "smooth",
                        });
                    }, 300);
                }
            }
        }
    }, [pathname, searchParams]); // Listen for changes in pathname and searchParams

    return null; // This component doesn't render anything
}

"use client";

import { useEffect } from "react";
import Script from "next/script";

export function LinkedInBadge() {
  useEffect(() => {
    // Re-initialize LinkedIn badges if the script is already loaded
    // (critical for SPA navigation where the script has already executed on a previous mount)
    if (typeof window !== "undefined" && (window as any).LIRenderAll) {
      (window as any).LIRenderAll();
    }
  }, []);

  return (
    <div className="w-full flex justify-center items-center overflow-hidden">
      <Script
        src="https://platform.linkedin.com/badges/js/profile.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (typeof window !== "undefined" && (window as any).LIRenderAll) {
            (window as any).LIRenderAll();
          }
        }}
      />
      <div
        className="badge-base LI-profile-badge mx-auto"
        data-locale="en_US"
        data-size="large"
        data-theme="dark"
        data-type="VERTICAL"
        data-vanity="darshitayar"
        data-version="v1"
        style={{ maxWidth: "100%", display: "block" }}
      >
        <a
          className="badge-base__link LI-simple-link"
          href="https://in.linkedin.com/in/darshitayar"
        >
          Darshit Jatinkumar Ayar
        </a>
      </div>
    </div>
  );
}

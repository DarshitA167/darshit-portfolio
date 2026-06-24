import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Darshit Ayar | Cybersecurity Engineer",
    short_name: "Darshit Ayar",
    description: "Cybersecurity Engineer, AI Builder, Founder & President of Chakra Cyber Club. Explore projects including TrustGrid, Chakra X, and security research.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#00FF88",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

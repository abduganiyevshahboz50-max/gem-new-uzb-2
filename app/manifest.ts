import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yangi O'zbekiston",
    short_name: "New Uzbekistan",
    description:
      "A visionary urban development showcasing premium architecture, infrastructure and lifestyle across the new district.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0f1f",
    theme_color: "#1d4ed8",
    icons: [],
  };
}

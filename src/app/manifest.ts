import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dastarkhan Demo",
    short_name: "Dastarkhan",
    description: "Демо бронирования ресторанов с интерактивной картой зала.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F1E7",
    theme_color: "#123D2D",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}

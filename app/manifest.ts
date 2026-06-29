import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Roshin & Robin — Wedding Invitation",
    short_name: "R & R",
    description: "The wedding invitation of Roshin Mariam Roy and Robin Geevarghese",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ea",
    theme_color: "#173b32",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

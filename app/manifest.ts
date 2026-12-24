import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yuya Kigure Portfolio Site",
    short_name: "YUYA KIGURE",
    description: "Yuya Kigure Portfolio Site",
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe6",
    theme_color: "#101c2b",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

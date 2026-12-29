import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShopEase — Everyday, elevated." },
      { name: "description", content: "Browse everyday essentials, manage your shopping cart, and try ShopEase's demo checkout. No real payments." },
      { property: "og:title", content: "ShopEase — Everyday, elevated." },
      { property: "og:description", content: "A fictional everyday essentials store with a fully working demo shopping cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Open the original single-file site directly, preserving browser cart storage.
function Index() {
  useEffect(() => {
    window.location.replace("/shopease.html");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <a href="/shopease.html">Open ShopEase →</a>
    </main>
  );
}

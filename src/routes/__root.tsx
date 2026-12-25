import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const assetBase = import.meta.env.BASE_URL;
const APP_NAME = "Prompt Shelf";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "noindex,nofollow" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Clear Brand Studio prompt library. Tap a card, copy the prompt, paste it. Written so anyone on the team can use it.",
      },
      { name: "theme-color", content: "#f4efe8" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: `${assetBase}favicon.svg` },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Roboto:wght@400;500;700&display=swap",
      },
      { rel: "manifest", href: `${assetBase}__grok/manifest.webmanifest` },
      { rel: "apple-touch-icon", href: `${assetBase}__grok/icon-180.png` },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

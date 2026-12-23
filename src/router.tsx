import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

function basepathFromVite() {
  const raw = import.meta.env.BASE_URL ?? "/";
  if (raw === "/" || raw === "") return "/";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: basepathFromVite(),
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
  });
}

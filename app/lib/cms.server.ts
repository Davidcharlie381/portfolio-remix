import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { createCms, renderMarkdown } from "v0-cms";
import config from "../../v0-cms.config";

const bundledMarkdown = import.meta.glob("../../.v0-cms/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const productionContentDir = process.env.VERCEL
  ? join(tmpdir(), "devcharlie-v0-cms")
  : undefined;

export const cms = createCms({
  config,
  ...(productionContentDir ? { dir: productionContentDir } : {}),
});

let contentReady: Promise<void> | undefined;

export function renderCmsMarkdown(markdown: string) {
  return renderMarkdown(markdown);
}

export async function prepareCmsContent() {
  if (!productionContentDir) return;

  contentReady ??= Promise.all(
    Object.entries(bundledMarkdown).map(async ([sourcePath, markdown]) => {
      const contentPath = sourcePath.split("../../.v0-cms/")[1];
      if (!contentPath) throw new Error("Unexpected bundled CMS content path");

      const destination = resolve(productionContentDir, contentPath);
      const destinationRelative = relative(productionContentDir, destination);
      if (destinationRelative.startsWith(`..${sep}`) || destinationRelative === "..") {
        throw new Error("Invalid bundled CMS content path");
      }

      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, markdown, "utf8");
    }),
  ).then(() => undefined);

  await contentReady;
}

import data from "@/data/data";

const host = `https://${data.personal.domain}`;

// ponytail: lastModified is the build time, so it moves on every deploy even
// if a page did not change. Hardcode per-page dates if that ever matters.
export default function sitemap() {
  const lastModified = new Date();
  return ["/", "/narrative"].map((path) => ({
    url: path === "/" ? host : `${host}${path}`,
    lastModified,
  }));
}

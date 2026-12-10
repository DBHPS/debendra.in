import data from "@/data/data";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${data.personal.domain}/sitemap.xml`,
  };
}

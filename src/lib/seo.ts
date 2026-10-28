export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} · AuditVerse AI` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · AuditVerse AI` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});

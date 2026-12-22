export const rehearsal = process.env.STUDIO_PREVIEW === "1";
const files = import.meta.glob("./entries/*/*/index.md", { eager: true });
const previews = new Set(
  Object.keys(files)
    .filter((path) => path.startsWith("./entries/preview/"))
    .map((path) => files[path].frontmatter.slug),
);
export const posts = Object.entries(files)
  .filter(([path, entry]) =>
    path.startsWith("./entries/preview/")
      ? rehearsal
      : path.startsWith("./entries/published/") &&
        entry.frontmatter.published === true &&
        !(rehearsal && previews.has(entry.frontmatter.slug)),
  )
  .map(([path, entry]) => {
    const { slug, stages } = entry.frontmatter;
    if (
      !/^[a-z0-9-]+$/.test(slug) ||
      !path.endsWith("/" + slug + "/index.md") ||
      !stages?.length ||
      stages.some((s) => !/^[a-z0-9-]+\.png$/i.test(s.file) || !s.alt)
    )
      throw Error("Invalid study " + path);
    return { ...entry, folder: path.slice(2, -8) };
  });

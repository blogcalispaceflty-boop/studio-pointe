export function getBlogImage(blog) {
  const value = [
    blog?.featured_image_url,
    blog?.image_url,
    blog?.featured_image,
  ].find(
    (item) =>
      typeof item === "string" && item.trim()
  );

  if (!value) return null;

  const image = value.trim();

  // Support local image previews (e.g. FileReader or blob URLs).
  if (/^(blob:|data:)/i.test(image)) {
    return image;
  }

  // Support CDN and absolute image URLs.
  if (/^https?:\/\//i.test(image)) {
    try {
      const url = new URL(image);
      // Auto-correct any legacy or misconfigured URL that pointed to /blogs/ without /storage/
      if (
        (url.origin === window.location.origin ||
          url.hostname === "localhost" ||
          url.hostname === "127.0.0.1") &&
        url.pathname.startsWith("/blogs/") &&
        !url.pathname.startsWith("/storage/")
      ) {
        url.pathname = `/storage${url.pathname}`;
        return url.toString();
      }
    } catch {
      // Ignore URL parse errors and return as-is
    }
    return image;
  }

  const origin = (
    import.meta.env.VITE_API_URL ||
    window.location.origin
  )
    .replace(/\/api\/?$/, "")
    .replace(/\/+$/, "");

  // Normalize image paths.
  const path = image
    .replace(/^\/+/, "")
    .replace(/^public\//, "")
    .replace(/^storage\//, "");

  const fullPath = path.startsWith("blogs/")
    ? path
    : `blogs/${path}`;

  // Public disk assets are served under /storage/...
  return `${origin}/storage/${fullPath}`;
}

// Strapi can label HEIC uploads as JPEG, so use the Cloudinary URL.
export function cloudinaryImageUrl(url?: string | null) {
  if (!url || !/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url)) {
    return url ?? undefined;
  }
  return url.replace(/\.heic(?=[?#]|$)/i, ".jpg");
}

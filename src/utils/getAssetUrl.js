/**
 * Builds a URL for static assets using the project's BASE_URL.
 *
 * Use this function for images, videos, icons, and other asset files.
 * Leading slashes are removed to prevent incorrect paths when BASE_URL
 * already contains a trailing slash.
 *
 * Example:
 * getAssetUrl("/src/assets/images/logo.svg")
 * → "/Foodieland/src/assets/images/logo.svg"
 */
const getAssetUrl = (path) => {
   if (!path) {
      return "";
   }

   return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

export default getAssetUrl;

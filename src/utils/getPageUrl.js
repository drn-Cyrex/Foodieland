/**
 * Builds a URL for page navigation using the project's BASE_URL.
 *
 * Use this function for internal page and route links.
 * Leading slashes are removed to keep the resulting URL consistent
 * with the project's BASE_URL.
 *
 * Example:
 * getPageUrl("/recipes")
 * → "/Foodieland/recipes"
 */
const getPageUrl = (path = "") => {
   const normalizedPath = path.replace(/^\/+/, "");

   return `${import.meta.env.BASE_URL}${normalizedPath}`;
};

export default getPageUrl;
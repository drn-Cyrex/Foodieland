const getPageUrl = (path = "") => {
   const normalizedPath = path.replace(/^\/+/, "");

   return `${import.meta.env.BASE_URL}${normalizedPath}`;
};

export default getPageUrl;

import posts from "../../data/blog/posts.json";

export const getAllPosts = () => {
   return posts;
};

export const getPostBySlug = (slug) => {
   return posts.find((post) => post.slug === slug);
};

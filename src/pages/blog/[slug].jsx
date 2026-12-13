import { getAllPosts } from "@/api/blog"
import BlogPostContent from "@/sections/BlogPostContent/BlogPostContent"
import BlogPostHero from "@/sections/BlogPostHero/BlogPostHero"
import Subscribe from "@/sections/Subscribe/Subscribe"

export const getStaticData = async () => {
   const posts = getAllPosts()

   return posts.map((post) => ({
      paths: {
         slug: post.slug,
      },
      props: {
         post,
      },
   }))
}

export default function BlogPost({ post }) {
   return (
      <div className="post-page">
         <BlogPostHero post={post} />
         <BlogPostContent post={post} />
         <Subscribe
            container={false}
            lightSubscribe='light'
            lightField
         />
      </div>
   )
}
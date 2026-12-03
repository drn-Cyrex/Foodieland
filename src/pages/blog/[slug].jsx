import { getAllPosts } from "@/api/blog"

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
      <main>
         <h1>{post.title}</h1>

         <p>{post.description}</p>

         <p>{post.date}</p>

         <p>{post.author.name}</p>
      </main>
   )
}
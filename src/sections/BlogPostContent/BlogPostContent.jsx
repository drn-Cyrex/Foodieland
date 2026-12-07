import './BlogPostContent.scss'

const BlogPostContent = ({ post }) => {

   return (
      <div className='post-content container'>
         <article>
            {post.content.map((item, index) => {
               if (item.type === 'heading') {
                  return <h2 key={index}>{item.text}</h2>
               }
               if (item.type === 'paragraph') {
                  return <p key={index}>{item.text}</p>
               }
               if (item.type === 'quote') {
                  return <blockquote
                     key={index}>{item.text}
                  </blockquote>
               }
               return null
            })}
         </article>

      </div>
   )
}

export default BlogPostContent

/*

*/
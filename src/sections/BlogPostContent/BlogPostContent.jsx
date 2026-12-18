import './BlogPostContent.scss'
import { Image } from 'minista'
import getAssetUrl from '@/utils/getAssetUrl'

const BlogPostContent = ({ post }) => {
   return (
      <section className='post-content container'>
         <article>
            {post.content.map((item, index) => {

               if (item.type === 'section') {
                  return (
                     <section className='post-section' key={index}>
                        <h2>{item.heading}</h2>

                        {item.paragraphs.map((paragraph, paragraphIndex) => (
                           <p key={paragraphIndex}>{paragraph}</p>
                        ))}
                     </section>
                  )
               }

               if (item.type === 'image') {
                  return (
                     <figure
                        className={`post-image post-image--${item.variant}`}
                        key={index}
                     >
                        <img
                           src={item.src}
                           alt={item.alt}
                        />
                        {/* <img
                           src={getAssetUrl(item.src)} 
                           alt={item.alt}
                        /> */}
                     </figure>
                  )
               }

               if (item.type === 'quote') {
                  return (
                     <blockquote className='post-quote' key={index}>
                        <p>{item.text}</p>

                        {item.author && (
                           <cite>— {item.author}</cite>
                        )}
                     </blockquote>
                  )
               }

               return null
            })}
         </article>
      </section>
   )
}

export default BlogPostContent
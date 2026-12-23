import './BlogPostHero.scss'
import { Image } from 'minista'

import AuthorCard from '@/components/ui/AuthorCard/AuthorCard'
import RecipeBanner from '@/components/ui/RecipeBanner/RecipeBanner'


const BlogPostHero = ({ post }) => {

   return (
      <div className='post-hero container'>
         <div className='post-hero__content'>
            <h1 className='post-hero__title'>
               {post.title}
            </h1>
            <p className='post-hero__description'>
               {post.description}
            </p>
            <AuthorCard
               name={post.author.name}
               imgSrc={post.author.image}
               alt={post.author.alt}
               date={post.date}
            />
         </div>
         <div className='post-hero__media'>
            <Image
               src={post.image.src}
               alt={post.image.alt}
            />
            <RecipeBanner mode='mini' />
         </div>
      </div>
   )
}

export default BlogPostHero
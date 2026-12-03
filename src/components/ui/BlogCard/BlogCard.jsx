import "./BlogCard.scss"
import getAssetUrl from "@/utils/getAssetUrl"

const BlogCard = (props) => {

   const {
      slug,
      image = {},
      title,
      description,
   } = props

   return (
      <article className="blog-card">

         <div className="blog-card__image">
            <img
               src={getAssetUrl(image.src)}
               alt={image.alt}
            />
         </div>

         <div className="blog-card__info">
            <h3>{title}</h3>
            <p>{description}</p>

            <a
               href={`${import.meta.env.BASE_URL}blog/${slug}`}
               className="blog-card__link"
            >

               more details
            </a>
         </div>

      </article>
   )
}

export default BlogCard
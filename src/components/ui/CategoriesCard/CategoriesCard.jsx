import './CategoriesCard.scss'
import clsx from 'clsx'
import { Image } from 'minista'

const CategoriesCard = (props) => {
   const {
      title,
      imgSrc,
      backgroundGradient,
   } = props

   const styles = {
      backgroundImage: backgroundGradient,
   }

   return (
      <article
         // className='category-card'
         className={clsx('category-card')}
         style={{ styles }}
      >
         <Image src={imgSrc} alt='' />
         <h3 className='category-card__title'>{title}</h3>
      </article>
   )
}

export default CategoriesCard
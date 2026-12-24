import getPageUrl from '@/utils/getPageUrl'
import './RecipeBanner.scss'

import clsx from 'clsx'


import { Image } from 'minista'

const RecipeBanner = (props) => {

   const {
      className,
      mode
   } = props

   const item = {
      type: 'banner',
      title: 'Don’t forget to eat healthy food',
      site: 'www.foodieland.com'
   }

   return (
      <a
         className={clsx(
            className,
            'recipe__banner',
            mode && `recipe__banner-${mode}`
         )}
         href={getPageUrl('/foodieland')}
      >

         {mode === 'mini' ? (
            <>
               <svg
                  className='recipe__banner-text'
                  viewBox='0 0 200 200'
                  aria-hidden='true'
               >
                  <defs>
                     <path
                        id='recipe-banner-circle'
                        d='
                           M 100,100
                           m -78,0
                           a 78,78 0 1,1 156,0
                           a 78,78 0 1,1 -156,0
                        '
                     />
                  </defs>

                  <text>
                     <textPath href='#recipe-banner-circle'>
                        Don’t forget to eat healthy food •
                     </textPath>
                  </text>
               </svg>

               <Image
                  className='recipe__banner-image'
                  src='/src/assets/images/banner.png'
                  alt=''
               />
            </>
         ) : (
            <>
               <h3>{item.title}</h3>

               <Image
                  src='/src/assets/images/banner.png'
                  alt=''
               />

               <span>{item.site}</span>
            </>
         )}

      </a>
   )
}

export default RecipeBanner
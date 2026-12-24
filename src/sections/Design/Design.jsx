import './Design.scss'
import { Image } from 'minista'

const Design = () => {

   const designsPage = [
      {
         page: 'Home Page',
         content: [
            {
               titleD: 'design',
               imageD: '/src/assets/images/design/1-HomePage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/src/assets/images/design/1-HomePage-R1.png',
            },
         ],
      },
      {
         page: 'Details Page',
         content: [
            {
               titleD: 'design',
               imageD: '/src/assets/images/design/3-RecipeDetails-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/src/assets/images/design/3-RecipeDetails-R1.png',
            },
         ],
      },
      {
         page: 'Block List Page',
         content: [
            {
               titleD: 'design',
               imageD: '/src/assets/images/design/4-BlogListPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/src/assets/images/design/4-BlogListPage-R.png',
            },
         ],
      },
      {
         page: 'Block Post Page',
         content: [
            {
               titleD: 'design',
               imageD: '/src/assets/images/design/5-BlogPostPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/src/assets/images/design/5-BlogPostPage-R.png',
            },
         ],
      },
      {
         page: 'Contact Page',
         content: [
            {
               titleD: 'design',
               imageD: '/src/assets/images/design/6-ContactPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/src/assets/images/design/6-ContactPage-R.png',
            },
         ],
      },
   ]

   return (
      <div className="designs ">
         {designsPage.map(({ page, content }) => (
            <section className="designs__item container" key={page}>
               <h2 className="designs__title">
                  {page}
               </h2>

               <div className="designs__content">
                  <div className="designs__column">
                     <span className="designs__label">
                        {content[0].titleD}
                     </span>

                     <img
                        className="designs__image"
                        src={content[0].imageD}
                        alt={`${page} design`}
                     />
                  </div>

                  <div className="designs__column">
                     <span className="designs__label">
                        {content[1].titleR}
                     </span>

                     <img
                        className="designs__image"
                        src={content[1].imageR}
                        alt={`${page} redesign`}
                     />
                  </div>
               </div>
            </section>
         ))}
      </div>
   )
}

export default Design


// <div
//    className={title === 'design' ? 'design' : 'redesign'}
//    key={title}
// >
//    <span>{title}</span>

//    <Image
//       src={image}
//       alt={`${page} ${title}`}
//    />
// </div>
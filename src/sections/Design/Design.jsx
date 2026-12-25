import './Design.scss'

const Design = () => {

   const designsPage = [
      {
         page: 'Home Page',
         content: [
            {
               titleD: 'design',
               imageD: '/images/design/1-HomePage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/images/design/1-HomePage-R1.png',
            },
         ],
      },
      {
         page: 'Details Page',
         content: [
            {
               titleD: 'design',
               imageD: '/images/design/3-RecipeDetails-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/images/design/3-RecipeDetails-R1.png',
            },
         ],
      },
      {
         page: 'Blog List Page',
         content: [
            {
               titleD: 'design',
               imageD: '/images/design/4-BlogListPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/images/design/4-BlogListPage-R.png',
            },
         ],
      },
      {
         page: 'Blog Post Page',
         content: [
            {
               titleD: 'design',
               imageD: '/images/design/5-BlogPostPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/images/design/5-BlogPostPage-R.png',
            },
         ],
      },
      {
         page: 'Contact Page',
         content: [
            {
               titleD: 'design',
               imageD: '/images/design/6-ContactPage-D.png',
            },
            {
               titleR: 'redesign',
               imageR: '/images/design/6-ContactPage-R.png',
            },
         ],
      },
   ]

   return (
      <div className="designs">
         <section className="designs__intro container">
            <span className="designs__eyebrow">
               Design concept
            </span>

            <p className="designs__intro-description">
               The original Foodieland design was redesigned with a stronger
               visual identity, clearer content hierarchy, and a more editorial
               approach to presenting recipes and culinary content.
            </p>

            <p className="designs__intro-description">
               Each page was redesigned individually while keeping the overall
               product experience consistent. The redesign focuses on typography,
               spacing, composition, responsive layouts, visual storytelling,
               and a more distinctive relationship between content and imagery.
            </p>
         </section>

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

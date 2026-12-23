import "./InstagramCard.scss"
import { Image } from "minista"

import Icon from "../Icon/Icon"

const InstagramCard = (props) => {

   const {
      imgSrc,
   } = props

   return (
      <div className="instagram__card">
         <header className="instagram__card-header">
            <Image className="instagram__card-logo"
               src="/src/assets/images/instagram-logo-card.svg" />
            <div>
               <h4 className="instagram__card-title">
                  Foodieland
               </h4>
               <span className="instagram__card-location">
                  Grodno: Belarus
               </span>
            </div>
         </header>

         <div className="instagram__card-content">
            <Image src={imgSrc} />
         </div>

         <footer className="instagram__card-footer">
            <Icon name={'like'} />
            <Icon name={'comment'} />
            <Icon name={'share'} />
            <Icon name={'save'} />
         </footer>
      </div>
   )
}

export default InstagramCard
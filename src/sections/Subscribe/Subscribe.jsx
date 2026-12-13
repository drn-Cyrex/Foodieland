import "./Subscribe.scss"
import Field from "@/components/ui/Field/Field"
import Section from "@/layouts/Section/Section"
import clsx from "clsx"

const Subscribe = (props) => {
   const {
      lightSubscribe,
      lightField,
      container = true
   } = props

   return (
      <Section
         className={clsx(
            'subscribe',
            container && 'container',
            lightSubscribe && `subscribe--${lightSubscribe}`
         )}
         title="Deliciousness to your inbox"
         titleId="subscribe"
         description="Get fresh recipes, cooking inspiration, and delicious ideas delivered straight to your inbox. Subscribe and never miss a new recipe from Foodieland."
         isHeaderVertical
      >

         <form className="subscribe-form__mail" action="">
            <Field
               lightField={lightField}
               label="Your email address..."
               type="email"
               name="subscribe-mail"
               id="subscribe-mail"
               ariaLabel="mail"
               iconName="mail"
            />
         </form>

      </Section>
   )
}

export default Subscribe



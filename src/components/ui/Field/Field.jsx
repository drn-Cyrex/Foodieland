import './Field.scss'
import Icon from '../Icon/Icon'
import clsx from 'clsx'

const Field = (props) => {

   const {
      label,
      type,
      name,
      id,
      ariaLabel,
      iconName,
      lightField
   } = props

   return (
      <div className={clsx("form-group",
         lightField && `form-group--light`)}
      >

         <label htmlFor={id}>
            {label}
         </label>

         <input
            type={type}
            name={name}
            id={id}
            placeholder=""
            required
         />

         <button
            type="submit"
            aria-label={ariaLabel}
         >
            <Icon name={iconName} />
         </button>

      </div>
   )
}

export default Field
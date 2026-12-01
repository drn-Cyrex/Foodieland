import './Field.scss'
import Icon from '../Icon/Icon'

const Field = (props) => {

   const {
      label,
      type,
      name,
      id,
      ariaLabel,
      iconName,
   } = props

   return (
      <div className="form-group" action="">

         <label htmlFor={id}>
            {label}
         </label>

         <input
            type={type}
            name={name}
            id={id}
            placeholder=''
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



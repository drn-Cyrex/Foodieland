import RecipesList from "@/sections/RecipesList/RecipesList"
import Subscribe from "@/sections/Subscribe/Subscribe"

export const metadata = {
   title: "recipes",
}

export default function () {
   return (
      <>
         <RecipesList />
         <Subscribe/>
      </>
   )
}

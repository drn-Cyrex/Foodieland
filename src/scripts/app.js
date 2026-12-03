import {} from "@/scripts/modules/HeaderHidden";
import {} from "@/scripts/modules/OverlayMenu";
import {} from "@/scripts/modules/OverlayFilter";
import {} from "@/scripts/modules/Pagination";
import initHeroSlider from "@/scripts/modules/SliderHero";
import {} from "@/scripts/modules/RecipesFilter";
import initFieldAnimation from "@/scripts/modules/FieldAnimation";

// import {} from "./modules/Test";

initHeroSlider();

document.addEventListener("DOMContentLoaded", () => {
   initFieldAnimation();
});

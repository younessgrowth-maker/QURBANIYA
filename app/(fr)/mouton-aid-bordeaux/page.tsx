import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.bordeaux;

export const metadata = cityMetadata(city);

export default function MoutonAidBordeaux() {
  return <CityLanding city={city} />;
}

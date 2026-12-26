import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.rouen;

export const metadata = cityMetadata(city);

export default function MoutonAidRouen() {
  return <CityLanding city={city} />;
}

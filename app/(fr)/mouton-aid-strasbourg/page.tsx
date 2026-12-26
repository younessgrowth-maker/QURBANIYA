import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.strasbourg;

export const metadata = cityMetadata(city);

export default function MoutonAidStrasbourg() {
  return <CityLanding city={city} />;
}

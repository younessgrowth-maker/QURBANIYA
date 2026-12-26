import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.grenoble;

export const metadata = cityMetadata(city);

export default function MoutonAidGrenoble() {
  return <CityLanding city={city} />;
}

import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.paris;

export const metadata = cityMetadata(city);

export default function MoutonAidParis() {
  return <CityLanding city={city} />;
}

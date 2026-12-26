import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.lille;

export const metadata = cityMetadata(city);

export default function MoutonAidLille() {
  return <CityLanding city={city} />;
}

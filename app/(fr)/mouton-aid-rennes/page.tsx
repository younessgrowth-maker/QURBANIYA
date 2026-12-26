import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.rennes;

export const metadata = cityMetadata(city);

export default function MoutonAidRennes() {
  return <CityLanding city={city} />;
}

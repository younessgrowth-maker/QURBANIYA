import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.nantes;

export const metadata = cityMetadata(city);

export default function MoutonAidNantes() {
  return <CityLanding city={city} />;
}

import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.nimes;

export const metadata = cityMetadata(city);

export default function MoutonAidNimes() {
  return <CityLanding city={city} />;
}

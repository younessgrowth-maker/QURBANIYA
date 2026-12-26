import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.dijon;

export const metadata = cityMetadata(city);

export default function MoutonAidDijon() {
  return <CityLanding city={city} />;
}

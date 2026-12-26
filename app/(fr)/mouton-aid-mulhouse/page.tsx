import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.mulhouse;

export const metadata = cityMetadata(city);

export default function MoutonAidMulhouse() {
  return <CityLanding city={city} />;
}

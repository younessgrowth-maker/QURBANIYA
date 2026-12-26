import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.lyon;

export const metadata = cityMetadata(city);

export default function MoutonAidLyon() {
  return <CityLanding city={city} />;
}

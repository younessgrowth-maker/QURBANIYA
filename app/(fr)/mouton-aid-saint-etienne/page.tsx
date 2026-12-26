import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES["saint-etienne"];

export const metadata = cityMetadata(city);

export default function MoutonAidSaintEtienne() {
  return <CityLanding city={city} />;
}

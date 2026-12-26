import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.toulouse;

export const metadata = cityMetadata(city);

export default function MoutonAidToulouse() {
  return <CityLanding city={city} />;
}

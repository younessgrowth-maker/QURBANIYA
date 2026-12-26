import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.marseille;

export const metadata = cityMetadata(city);

export default function MoutonAidMarseille() {
  return <CityLanding city={city} />;
}

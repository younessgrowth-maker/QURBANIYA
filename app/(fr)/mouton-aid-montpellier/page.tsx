import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.montpellier;

export const metadata = cityMetadata(city);

export default function MoutonAidMontpellier() {
  return <CityLanding city={city} />;
}

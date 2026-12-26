import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES["ile-de-france"];

export const metadata = cityMetadata(city);

export default function MoutonAidIleDeFrance() {
  return <CityLanding city={city} />;
}

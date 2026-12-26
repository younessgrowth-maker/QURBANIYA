import CityLanding, { cityMetadata } from "@/components/sections/CityLanding";
import { CITIES } from "@/lib/cities";

const city = CITIES.nice;

export const metadata = cityMetadata(city);

export default function MoutonAidNice() {
  return <CityLanding city={city} />;
}

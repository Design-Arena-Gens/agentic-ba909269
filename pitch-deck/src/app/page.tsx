import { PitchDeck } from "@/components/pitch-deck";
import { slides } from "@/data/slides";

export default function Home() {
  return <PitchDeck slides={slides} />;
}

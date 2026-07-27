import gift from "@/data/gift.json";
import { RomanticGift } from "@/components/RomanticGift";

export default function Home() {
  return <RomanticGift gift={gift} />;
}

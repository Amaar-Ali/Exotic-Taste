import { createFileRoute } from "@tanstack/react-router";

import { CinematicOpening } from "@/components/site/CinematicOpening";
import { BrandIntro } from "@/components/site/BrandIntro";
import { SignatureDishes } from "@/components/site/SignatureDishes";
import { MoodPicker } from "@/components/site/MoodPicker";
import { BuildTable } from "@/components/site/BuildTable";
import { StorySection } from "@/components/site/StorySection";
import { StillHungry } from "@/components/site/StillHungry";
import { DeliverySection } from "@/components/site/DeliverySection";
import { ORDER_URL, RESTAURANT } from "@/data/menu";

const title = "Exotic Taste — Modern Indian Food, Noida";
const description =
  "Delivery-only cloud kitchen in Sector 49, Noida. Familiar Indian cooking — thalis, paneer, parathas, chaat and shakes — cooked to order on Zomato.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FoodEstablishment",
          name: RESTAURANT.name,
          description,
          servesCuisine: RESTAURANT.cuisines,
          priceRange: "₹",
          telephone: RESTAURANT.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Door 146, 1st Floor, Zone 4, Near Prayag Hospital",
            addressLocality: "Noida",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
          },
          hasMenu: "/menu",
          url: ORDER_URL,
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <CinematicOpening />
      <BrandIntro />
      <SignatureDishes />
      <MoodPicker />
      <BuildTable />
      <StorySection />
      <StillHungry />
      <DeliverySection />
    </>
  );
}

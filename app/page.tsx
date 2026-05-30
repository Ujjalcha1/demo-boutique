import BoutiqueExperience from "@/components/boutique-experience";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Maison Elara Boutique Shop",
  image:
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=90",
  email: "boutique@email.com",
  telephone: "+1-212-555-0148",
  address: {
    "@type": "PostalAddress",
    streetAddress: "21 Maison Avenue",
    addressLocality: "Fashion District",
    addressCountry: "US"
  },
  openingHours: "Mo-Sa 10:00-20:00",
  priceRange: "$$$",
  sameAs: ["https://www.instagram.com/"]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <BoutiqueExperience />
    </>
  );
}

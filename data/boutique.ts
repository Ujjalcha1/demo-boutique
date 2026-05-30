import {
  CalendarDays,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone
} from "lucide-react";

import type {
  Collection,
  ContactItem,
  NavItem,
  PricingPlan,
  Showcase,
  Stat,
  Stylist,
  Testimonial,
  VideoItem
} from "@/types/boutique";

export const navItems: NavItem[] = [
  { label: "Story", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Showcase", href: "#showcase" },
  { label: "Styling", href: "#pricing" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" }
];

export const stats: Stat[] = [
  { value: "3.8K+", label: "Happy Clients" },
  { value: "120+", label: "Fashion Collections" },
  { value: "12", label: "Years Experience" },
  { value: "8.5K", label: "Shopping Appointments" }
];

export const collections: Collection[] = [
  {
    title: "Ethnic Wear",
    description: "Hand-finished silhouettes with heirloom embroidery and luminous drape.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    accent: "Blush zari"
  },
  {
    title: "Bridal Collection",
    description: "Ceremonial couture crafted for modern brides and destination rituals.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    accent: "Ivory couture"
  },
  {
    title: "Party Wear",
    description: "Evening-ready textures, sculptural sparkle, and statement movement.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    accent: "Champagne shine"
  },
  {
    title: "Casual Fashion",
    description: "Quiet luxury separates for refined everyday wardrobes.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
    accent: "Soft linen"
  },
  {
    title: "Designer Sarees",
    description: "Fluid classics reimagined with contemporary borders and jewel tones.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
    accent: "Gold weave"
  },
  {
    title: "Western Outfits",
    description: "Runway-inspired tailoring, silk dresses, and polished occasionwear.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85",
    accent: "Matte black"
  },
  {
    title: "Luxury Accessories",
    description: "Finishing accents in pearl, metal, satin, and archival textures.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85",
    accent: "Pearl edit"
  },
  {
    title: "Handbags",
    description: "Structured companions selected for craft, proportion, and polish.",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85",
    accent: "Leather atelier"
  },
  {
    title: "Jewelry Collection",
    description: "Fine and fashion jewelry for layered ceremony-to-evening styling.",
    image: "https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&w=900&q=85",
    accent: "Radiant gold"
  }
];

export const showcases: Showcase[] = [
  {
    title: "The Ivory Edit",
    eyebrow: "Resort couture",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1500&q=88"
  },
  {
    title: "Blush Atelier",
    eyebrow: "Occasion styling",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=88"
  },
  {
    title: "After Dark",
    eyebrow: "Evening silhouettes",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1500&q=88"
  }
];

export const videos: VideoItem[] = [
  {
    title: "Runway Mood",
    description: "A cinematic editorial sequence for seasonal silhouettes.",
    url: "https://www.youtube.com/watch?v=3YJ5cg5a03k"
  },
  {
    title: "Styling Session",
    description: "Layering, fittings, and event-ready boutique styling.",
    url: "https://www.youtube.com/watch?v=WcGnM7WNLuU"
  },
  {
    title: "Bridal Details",
    description: "Jewelry, drape, textile, and final ceremony polish.",
    url: "https://www.youtube.com/watch?v=Q6omsDyFNlk"
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    title: "Basic Styling",
    price: "$149",
    description: "A polished wardrobe refresh for one event or seasonal moment.",
    features: ["60-minute consultation", "3 curated outfit directions", "Accessory pairing", "Digital moodboard"]
  },
  {
    title: "Premium Styling",
    price: "$389",
    description: "A signature styling journey with boutique fitting support.",
    features: ["Private shop appointment", "8 complete looks", "Alteration guidance", "Priority collection access"],
    popular: true
  },
  {
    title: "Bridal Styling Package",
    price: "$899",
    description: "Ceremony-to-reception styling with couture-level attention.",
    features: ["Bridal concept board", "Family styling consult", "Jewelry and drape session", "Final fitting concierge"]
  }
];

export const stylists: Stylist[] = [
  {
    name: "Amara Solene",
    role: "Creative Director",
    experience: "12 years",
    specialty: "Bridal couture and editorial styling",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Mira Kapoor",
    role: "Senior Fashion Stylist",
    experience: "9 years",
    specialty: "Ethnic luxury and occasionwear",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Elena Moreau",
    role: "Accessory Curator",
    experience: "7 years",
    specialty: "Jewelry, handbags, and finishing details",
    image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=800&q=85"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Rhea M.",
    quote: "The bridal fitting felt private, calm, and incredibly considered. Every detail looked intentional.",
    rating: 5,
    service: "Bridal Styling"
  },
  {
    name: "Anika S.",
    quote: "Their party edit made me feel elegant without looking overdone. The silhouettes were perfect.",
    rating: 5,
    service: "Premium Styling"
  },
  {
    name: "Leah V.",
    quote: "The team translated my moodboard into a wardrobe that actually works for my life.",
    rating: 5,
    service: "Seasonal Refresh"
  },
  {
    name: "Nora K.",
    quote: "A boutique experience with international polish. I left with pieces I will wear for years.",
    rating: 5,
    service: "Collection Preview"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"
];

export const contactItems: ContactItem[] = [
  { label: "Shop", value: "21 Maison Avenue, Fashion District", icon: MapPin },
  { label: "Call", value: "+1 (212) 555-0148", icon: Phone },
  { label: "Email", value: "boutique@email.com", icon: Mail },
  { label: "Hours", value: "Mon-Sat, 10:00 AM - 8:00 PM", icon: Clock },
  { label: "Appointments", value: "Private shopping available daily", icon: CalendarDays },
  { label: "Instagram", value: "@maisonelara", icon: Instagram }
];

export const mailtoLink =
  "mailto:boutique@email.com?subject=Boutique%20Inquiry&body=Hello%20Boutique,%0A%0AI%20would%20like%20to%20know%20more%20about%20your%20fashion%20collections.%0A%0AName:%0APhone:%0AInterested%20Collection:%0AMessage:%0A";

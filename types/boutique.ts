import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Collection = {
  title: string;
  description: string;
  image: string;
  accent: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Showcase = {
  title: string;
  eyebrow: string;
  image: string;
};

export type VideoItem = {
  title: string;
  description: string;
  url: string;
};

export type PricingPlan = {
  title: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
};

export type Stylist = {
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
};

export type Testimonial = {
  name: string;
  quote: string;
  rating: number;
  service: string;
};

export type ContactItem = {
  label: string;
  value: string;
  icon: LucideIcon;
};
